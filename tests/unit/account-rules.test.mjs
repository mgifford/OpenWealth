import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { ACCOUNT_RULES_CA_2026 } from "../../src/engine/data/account-rules.ca-2026.js";
import { applyAnnualAccountFlow } from "../../src/engine/accounts/index.js";
import { projectCashflow } from "../../src/engine/scenarios/index.js";

const publicRules = JSON.parse(
  readFileSync(join(process.cwd(), "data", "public", "tax", "account-rules.ca-2026.json"), "utf8")
);

function syntheticAccount(accountType, overrides = {}) {
  return {
    account_id: `${accountType}-1`,
    account_type: accountType,
    current_balance: 0,
    ...overrides
  };
}

function contributeForYears(account, yearlyAmount, years) {
  let current = account;
  const contributions = [];
  for (let year = 0; year < years; year += 1) {
    current = applyAnnualAccountFlow(current, { contribution: yearlyAmount, annualReturnRate: 0 });
    contributions.push(current.contribution);
  }
  return { account: current, contributions };
}

test("public JSON rules and engine rules are identical", () => {
  assert.deepEqual(ACCOUNT_RULES_CA_2026, publicRules);
});

test("2026 limits match CRA figures", () => {
  const { accounts } = ACCOUNT_RULES_CA_2026;

  assert.equal(ACCOUNT_RULES_CA_2026.tax_year, 2026);
  assert.equal(accounts.rrsp.annual_contribution_cap, 33810);
  assert.equal(accounts.tfsa.annual_contribution_cap, 7000);
  assert.equal(accounts.fhsa.annual_contribution_cap, 8000);
  assert.equal(accounts.fhsa.lifetime_contribution_cap, 40000);
  assert.equal(accounts.resp.annual_contribution_cap, null);
  assert.equal(accounts.resp.lifetime_contribution_cap, 50000);
});

test("every registered plan cites an official source and a checked date", () => {
  for (const type of ["tfsa", "rrsp", "fhsa", "resp"]) {
    const rule = ACCOUNT_RULES_CA_2026.accounts[type];
    assert.match(rule.source_url, /^https:\/\/www\.canada\.ca\//, `${type} source_url`);
    assert.match(rule.checked_date, /^\d{4}-\d{2}-\d{2}$/, `${type} checked_date`);
    assert.ok(rule.notes.length > 0, `${type} notes`);
  }
});

test("RRSP contributions are capped at the 2026 dollar limit", () => {
  const result = applyAnnualAccountFlow(syntheticAccount("rrsp"), { contribution: 40000 });
  assert.equal(result.contribution, 33810);
});

test("RESP has no annual cap but stops at the 50,000 lifetime limit", () => {
  const { account, contributions } = contributeForYears(syntheticAccount("resp"), 20000, 4);

  assert.deepEqual(contributions, [20000, 20000, 10000, 0]);
  assert.equal(account.lifetime_contributions, 50000);
});

test("FHSA is capped at 8,000 a year and 40,000 in total", () => {
  const { account, contributions } = contributeForYears(syntheticAccount("fhsa"), 9000, 6);

  assert.deepEqual(contributions, [8000, 8000, 8000, 8000, 8000, 0]);
  assert.equal(account.lifetime_contributions, 40000);
});

test("accounts without a lifetime cap do not gain a tracking field", () => {
  const result = applyAnnualAccountFlow(syntheticAccount("tfsa"), { contribution: 7000 });
  assert.equal("lifetime_contributions" in result, false);
});

test("projection warns that lifetime limits start counting at the first projection year", () => {
  const household = {
    people: [{ person_id: "p1", birth_year: 1990, retirement_target_age: 65 }],
    assumptions: { inflation_rate: 0.02, expected_return: 0.04 },
    accounts: [syntheticAccount("resp", { current_balance: 1000, annual_contribution: 2500 })]
  };
  const result = projectCashflow({ household, scenario: { projection_years: 3 }, currentAge: 36 });

  assert.ok(result.warnings.some((warning) => warning.includes("lifetime limits")));
});
