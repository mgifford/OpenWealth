// Mirror of data/public/tax/account-rules.ca-2026.json. Keep the two in step:
// tests/unit/account-rules.test.mjs fails if they differ.
export const ACCOUNT_RULES_CA_2026 = {
  version: "2026-02",
  jurisdiction: "CA",
  tax_year: 2026,
  accounts: {
    tfsa: {
      annual_contribution_cap: 7000,
      lifetime_contribution_cap: null,
      taxable_withdrawal: false,
      taxable_growth: false,
      source_url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html",
      checked_date: "2026-12-17",
      notes: "TFSA dollar limit for 2026. Unused room carries forward, and withdrawals are added back to room on January 1 of the next year. The engine applies the annual limit only; it does not track carried-forward room."
    },
    rrsp: {
      annual_contribution_cap: 33810,
      lifetime_contribution_cap: null,
      taxable_withdrawal: true,
      taxable_growth: false,
      source_url: "https://www.canada.ca/en/revenue-agency/services/tax/registered-plans-administrators/pspa/mp-rrsp-dpsp-tfsa-limits-ympe.html",
      checked_date: "2026-12-17",
      notes: "RRSP dollar limit for 2026. Each person's own deduction limit also depends on earned income, pension adjustments and unused room, so use the figure on their CRA notice of assessment."
    },
    fhsa: {
      annual_contribution_cap: 8000,
      lifetime_contribution_cap: 40000,
      taxable_withdrawal: true,
      taxable_growth: false,
      source_url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html",
      checked_date: "2026-12-17",
      notes: "8,000 a year and 40,000 over a lifetime. Up to 8,000 of unused room carries forward, which the engine does not model. Qualifying withdrawals for a first home are tax-free; taxable_withdrawal is true because a retirement projection treats FHSA withdrawals as non-qualifying."
    },
    resp: {
      annual_contribution_cap: null,
      lifetime_contribution_cap: 50000,
      taxable_withdrawal: false,
      taxable_growth: false,
      source_url: "https://www.canada.ca/en/services/benefits/education/education-savings/managing-plan.html",
      checked_date: "2026-12-20",
      notes: "50,000 lifetime per beneficiary across all RESPs, with no annual limit. Government grants do not count as contributions. taxable_withdrawal is false from the subscriber's view: contributions come back tax-free, while growth and grants paid out as educational assistance payments are taxed in the student's hands."
    },
    non_registered: {
      annual_contribution_cap: null,
      lifetime_contribution_cap: null,
      taxable_withdrawal: false,
      taxable_growth: true,
      source_url: null,
      checked_date: null,
      notes: "No contribution limit. Growth is taxable each year as interest, dividends or realized capital gains."
    }
  }
};
