import { ACCOUNT_RULES_CA_2026 } from "../data/account-rules.ca-2026.js";

const accountRules = ACCOUNT_RULES_CA_2026;

function isSet(value) {
  return value !== null && value !== undefined;
}

export function hasLifetimeCap(accountType) {
  return isSet(accountRules.accounts[accountType]?.lifetime_contribution_cap);
}

// Lifetime caps (FHSA, RESP) are counted from lifetime_contributions, which the
// projection starts at zero: contributions made before the projection are not known.
function clampContribution(account, contribution) {
  const rules = accountRules.accounts[account.account_type];
  let allowed = Math.max(0, contribution);

  if (isSet(rules?.annual_contribution_cap)) {
    allowed = Math.min(allowed, rules.annual_contribution_cap);
  }

  if (isSet(rules?.lifetime_contribution_cap)) {
    const remaining = rules.lifetime_contribution_cap - (account.lifetime_contributions ?? 0);
    allowed = Math.min(allowed, Math.max(0, remaining));
  }

  return allowed;
}

export function applyAnnualAccountFlow(account, flow) {
  const annualReturnRate = flow.annualReturnRate ?? 0;
  const requestedContribution = flow.contribution ?? account.annual_contribution ?? 0;
  const requestedWithdrawal = flow.withdrawal ?? account.annual_withdrawal ?? 0;

  const contribution = clampContribution(account, requestedContribution);
  const withdrawal = Math.max(0, requestedWithdrawal);

  const balanceAfterFlow = account.current_balance + contribution - withdrawal;
  const growth = balanceAfterFlow * annualReturnRate;
  const endingBalance = balanceAfterFlow + growth;

  const lifetimeTracking = hasLifetimeCap(account.account_type)
    ? { lifetime_contributions: (account.lifetime_contributions ?? 0) + contribution }
    : {};

  return {
    ...account,
    contribution,
    withdrawal,
    growth,
    current_balance: endingBalance,
    ...lifetimeTracking
  };
}

export function applyAccountFlows(accounts, flowByAccountId, annualReturnRate) {
  return accounts.map((account) =>
    applyAnnualAccountFlow(account, {
      annualReturnRate,
      ...(flowByAccountId[account.account_id] ?? {})
    })
  );
}

export function getAccountRules() {
  return accountRules;
}
