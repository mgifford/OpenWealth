# Investment Reading List

This list collects books behind OpenWealth's approach to personal finance:

- **Evidence over prediction**: low-cost, diversified, long-horizon investing, with uncertainty shown honestly.
- **Sufficiency**: deciding what is enough for a household, rather than treating more as always better.
- **Values**: money as a means to the life and the world a household wants.
- **Canadian context**: retirement income and the accounts Canadians actually use.

It is meant to:

- Help users build financial literacy alongside the planning tool and the [Practices guides](https://mgifford.github.io/OpenWealth/practices/).
- Provide background for LLMs assisting with scenario generation and explanation.
- Ground the tool's design decisions in established thinking.

This is **not** a trading reading list. OpenWealth is a planning tool, not a brokerage or trading platform.
Books about trading and stock picking that appeared in earlier versions of this list are kept at the end, under
"Other perspectives", with notes on why they are not models for this tool.

Suggestions are welcome, especially well-evidenced books on values-aligned investing in a Canadian context.

---

## Evidence-Based Foundations

### A Random Walk Down Wall Street
*Burton G. Malkiel (latest edition 2023)*

The canonical argument for passive, index-based investing. Explains efficient-market theory accessibly and shows
why market timing tends to underperform low-cost index funds over the long run.

**Relevance:** Core justification for using broad market return assumptions in scenario modelling.

---

### The Little Book of Common Sense Investing
*John C. Bogle (2007; 10th anniversary edition 2017)*

The founder of Vanguard makes the case that costs compound as surely as returns, and that owning the whole market
at the lowest cost is the most reliable strategy for most people.

**Relevance:** Supports OpenWealth's preference for low-cost, broadly diversified vehicles and for making fees
visible in scenarios.

---

### Irrational Exuberance
*Robert J. Shiller (3rd edition 2015)*

A data-driven examination of asset price bubbles and long-run mean reversion in equity and housing markets.
Shiller's CAPE ratio and narrative economics ideas are directly applicable to setting realistic long-run return
assumptions.

**Relevance:** Informs conservative return assumptions and the importance of scenario stress-testing. Referenced in
OpenWealth's sensitivity and simulation layers.

---

### Fooled by Randomness: The Hidden Role of Chance in Life and in the Markets
*Nassim Nicholas Taleb (2005)*

Argues that investment outcomes are far more driven by luck and randomness than skill or strategy, and that
humans systematically underestimate this.

**Relevance:** Motivation for showing scenario bands (best/likely/worst) rather than single point projections,
and for labelling inferred values clearly.

---

## Sufficiency and Values

### Your Money or Your Life
*Vicki Robin and Joe Dominguez (1992; revised 2018)*

Treats money as life energy: every purchase costs hours of your life. Its central question is how much is enough,
and its practical steps include tracking every dollar and measuring spending against fulfilment and values.

**Relevance:** The basis for framing plans around a household's own definition of enough, and for the
record-keeping habits in the Practices guides.

---

### Enough: True Measures of Money, Business, and Life
*John C. Bogle (2008)*

A short reflection on the difference between cost and value, and between accumulating and having enough, from
someone who spent a career in the investment industry.

**Relevance:** Reinforces sufficiency as a planning goal and scepticism of products that add cost without value.

---

### The Psychology of Money
*Morgan Housel (2020)*

Short essays on how behaviour, more than knowledge, drives financial outcomes: the role of luck, the value of room
for error, and why "enough" is hard to define and easy to overshoot.

**Relevance:** Supports separating process from outcome, building in margins of safety, and explaining results in
plain language.

---

## Canadian Planning and Retirement Income

### Retirement Income for Life: Getting More Without Saving More
*Frederick Vettese (2018)*

A Canadian actuary's approach to turning savings into lasting income, including the timing of CPP, the role of
annuities, and spending rules for the decumulation years.

**Relevance:** Directly relevant to OpenWealth's CPP and OAS timing scenarios and withdrawal strategies.

---

### Millionaire Teacher
*Andrew Hallam (2011)*

A Canadian teacher's account of building wealth on an ordinary salary with index funds, low costs and frugality.

**Relevance:** A plain-language companion for users new to index investing.

---

### The Wealthy Barber Returns
*David Chilton (2011)*

A Canadian classic's follow-up, focused on spending, debt and saving habits rather than investment selection.

**Relevance:** Background for the cash-flow and debt side of planning.

---

## History and Behaviour

### Extraordinary Popular Delusions and the Madness of Crowds
*Charles Mackay (1841)*

A historical account of speculative manias (tulip mania, the South Sea Bubble, John Law's Mississippi scheme).
Despite its age, it remains a clear account of how collective irrationality distorts prices.

**Relevance:** Historical grounding for why OpenWealth avoids momentum-based or sentiment-driven assumptions.

---

## Other Perspectives

These books were in earlier versions of this list. They are widely read and can be useful context, but they focus
on trading, stock picking or market structure. OpenWealth does not model these approaches and does not use them as
guidance for its LLM assistant.

- **Market Wizards: Interviews with Top Traders**, *Jack D. Schwager (updated edition 2012)*. Interviews with
  successful traders. The useful theme is discipline and risk control; the stories come from people who survived,
  which says little about the odds for everyone else.
- **One Up On Wall Street**, *Peter Lynch (2000)*. An argument that individual investors can beat institutions by
  picking stocks they understand. The patience and long horizon fit OpenWealth; the stock picking does not.
- **Common Stocks and Uncommon Profits and Other Writings**, *Philip A. Fisher (1958, revised)*. Qualitative,
  long-term analysis of individual companies. Relevant only to users who choose to hold individual stocks.
- **Dual Momentum Investing**, *Gary Antonacci (2015)*. A rules-based momentum strategy. It shows that a strategy
  can be written as deterministic rules, but backtested strategies like this are not assumptions OpenWealth uses.
- **Flash Boys: A Wall Street Revolt**, *Michael Lewis (2015)*. An account of high-frequency trading. Useful
  background on market structure and on why transparent, low-cost vehicles tend to serve ordinary investors
  better.

---

## For LLM Context

When an LLM assistant is used within OpenWealth for scenario drafting, explanation, or intake guidance, it should
reflect these principles:

1. **Assume markets are broadly efficient over long horizons** (Malkiel, Bogle). Do not generate outputs implying
   the user can reliably beat the market.

2. **Make uncertainty explicit** (Taleb, Shiller). Scenario outputs should express ranges, not single confident
   projections.

3. **Favour low-cost, broadly diversified vehicles** (Malkiel, Bogle). Do not suggest complex or opaque financial
   products.

4. **Separate process from outcome** (Housel, Taleb). A good plan followed consistently matters more than finding
   the "optimal" allocation.

5. **Long-term assumptions over short-term signals** (Bogle, Shiller). OpenWealth's engine uses rolling assumptions,
   not current market prices or sentiment.

6. **Plan for enough, not for more** (Robin and Dominguez, Bogle). Ask what the household considers enough for its
   goals and values, and do not frame higher balances as better by default.

7. **Never represent LLM output as financial advice.** Use deterministic engine outputs as the source of truth and
   LLM narration only to explain those outputs.

---

## Canadian-Specific Resources

The books above are a mix of Canadian and American titles. For Canadian planning specifics relevant to TFSA, RRSP,
FHSA, RESP, non-registered accounts, CPP, and OAS, refer to:

- **Canada Revenue Agency (CRA)** — [canada.ca/taxes](https://www.canada.ca/en/services/taxes.html)
- **Financial Consumer Agency of Canada (FCAC)** — [canada.ca/fcac](https://www.canada.ca/en/financial-consumer-agency.html)
- **Office of the Superintendent of Financial Institutions (OSFI)** — [osfi-bsif.gc.ca](https://www.osfi-bsif.gc.ca)
- **Canadian Couch Potato** — evidence-based passive investing for Canadian investors
  ([canadiancouchpotato.com](https://canadiancouchpotato.com))
- **The MoneySense ETF All-Stars** — annual list of recommended low-cost ETFs for Canadians
- **[Pooled adjusted cost base across brokerages](https://mycostbase.ca/blog/pooled-adjusted-cost-base-multiple-brokerages/)** — Worked example for the same investment held across Canadian taxable accounts.

These resources are freely available and directly applicable to the account types and tax rules that OpenWealth
models.

---

## Note on Sources

Some titles in this list were first drawn from the inventory at
[github.com/saz33m1/some-investment-books](https://github.com/saz33m1/some-investment-books), which provided a useful
catalogue of widely cited investment texts. This reading list links to published titles only — obtain books
through your local library, a legitimate retailer, or an authorised digital platform.
