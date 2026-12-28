# To-do: checks and updates

Things to check, update or verify later, by date. Tick items off when done, and update `lastChecked` in every article
whose facts you re-checked. Fact changes follow the usual rule: confirm against a primary source (law text, BGBl.,
Bundestag/Bundesrat documents, official bodies) before publishing.

## After 20 November 2026: Bundesrat session (done 2026-11-25)

- [x] **2027 social insurance figures** approved by the Bundesrat on 20 November 2026 (BR-Drs. 576/26 Beschluss).
      Updated freelancer-numbers, sick-pay, health-insurance/freelancers, public-cost, the calculator page and
      `rates.ts` (`gkvNext`).
  - [x] Published in BGBl. 2026 I Nr. 387 (18 Dec 2026); cited on freelancer-numbers, public-cost, freelancers.
- [ ] **Care reform** (Pflegeneuordnungsgesetz): note the Bundesrat's first-round opinion of 20 November (no decision).

## December 2026: bills that should pass before 1 January (checked 2026-12-19)

- [x] **Pflegeneuordnungsgesetz**: Bundestag 11 Dec, Bundesrat no objection 18 Dec (BR-Drs. 727/26 (B)). Final text:
      care ceiling = health ceiling (€6,375), childless surcharge 0.9 from 1 Jan 2027; new § 55c SGB XI: 0.52-point
      care surcharge for co-insured spouses from 1 Jan 2028 (same exceptions as § 242b SGB V). Pages, `rates.ts`
      (`gkvNext`) and the calculator updated.
  - [ ] Once promulgated, add the BGBl. citation as a source on freelancer-numbers and public-cost. Not yet in the
        BGBl. on 28 Dec 2026 (checked up to Nr. 431); it must be published by 31 Dec to start on 1 Jan.
- [x] **Jahressteuergesetz 2026**: Bundesrat consent 18 Dec (BR-Drs. 693/26 (B)); § 238 (1a) AO 0.3% a month from
      1 Jan 2027. freelancer-numbers and tax-prepayments updated.
  - [x] Published in BGBl. 2026 I Nr. 408 (22 Dec 2026); cited on freelancer-numbers, tax-prepayments, vat-returns.
- [x] **Founders' monthly VAT returns**: not extended (§ 18 (2) S. 6 UStG still says 2021 to 2026; JStG 2026 leaves
      it out). vat-returns, freelancer-taxes, freelancer-numbers, tax-registration-questionnaire updated.
- [x] **Pension contribution rate 2027**: 18.6% (BGBl. 2026 I Nr. 375). freelancer-numbers and pension updated.
- [x] **Insurers' own additional rates**: no article text depends on a named insurer's rate; insurer tables are only
      sources. New 2027 tables come with the January switch.
- [ ] **Einkommensteuerreformgesetz 2027** (BT-Drs. 21/8235): NOT passed in 2026. Coalition expects a vote in January
      2027, possibly retroactive to 1 Jan; first Bundestag sitting week from 11 January. Wording updated on
      freelancer-numbers and freelancer-taxes. When it passes, check the final figures (allowance €12,564, 42% from
      €70,601, 45% from €250,000, 47% from €280,000) and update `src/data/income-tax.ts` and its tests.
- [ ] **Compulsory pension insurance for new self-employed people** (Erstes ASK-Umsetzungsgesetz): cabinet decision
      postponed to 2027 on 8 Dec, no new date. pension, which-insurance and disability updated. Re-check in January,
      especially the cut-off date for existing freelancers (31 Dec 2026 in the draft).

## January 2027: yearly data switch

- [ ] **On 1 January:** merge the `jan-2027` branch (sick pay wait, ELSTER default delivery, founders' monthly VAT
      returns, Altersvorsorgedepot, income-proof deadline rewritten as current fact) and deploy. Its `lastChecked` and
      `updates` entries are dated 2027-01-01; adjust them if you merge later. Then check whether VAT notices now also go
      to ELSTER (`taxes/freelancer-taxes.mdx` still says they come by post).

- [ ] `src/data/rates.ts`: make 2027 the current `gkv` object (with `lastChecked`), update `gkvSources` to the 2027
      pages (TK Rechengrößen 2027, an insurer's 2027 table for voluntary members), then reset `gkvNext` for 2028.
- [ ] `src/lib/gkv.test.ts`: new reference cases from a 2027 insurer table. Run `npm test`.
- [ ] `src/data/income-tax.ts`: add `incomeTax2027` from the final § 32a EStG text (zone limits and coefficients),
      the solidarity surcharge limit and allowances; switch `incomeTax` to it.
- [ ] `src/lib/income-tax.test.ts`: reference values from the official 2027 basic and splitting tables. Run `npm test`.
- [ ] `freelancer-numbers.mdx`: once everything is final, turn "planned/bill" labels into final values.
- [ ] **ELSTER default delivery** started on 1 January 2027: rewrite "From 2027…" in `taxes/freelancer-taxes.mdx`
      (short answer and Callout) as current fact. Check whether VAT notices are now included.
- [ ] **Founders' VAT rule**, if not extended: the three Callouts now describe the present, not the future.
- [ ] **Sick pay rules from 2027** (`health-insurance/public-cost.mdx`, Callout "From 2027, choosing sick pay late
      means a wait"): rewrite in the present tense.
- [ ] **Deadlines in articles**: the "2026 return due 2 August 2027 / 29 February 2028" sentences stay valid until
      August 2027; plan the switch to the 2027 tax year (31 July 2028 is a Monday; advisor deadline 28 February 2029,
      a Wednesday; check for law changes first).
- [ ] Search all articles for year-specific wording (`grep -rn "2026\|2027" src/content/articles`) and update what has
      gone out of date. Most hits: freelancer-numbers, health-insurance/freelancers, public-cost, invoice,
      freelancer-taxes, tax-prepayments, vat-returns.

## Later in 2027

- [ ] **July 2027**: Berlin usually updates its pension figures for permit applicants over 45 on 1 July; check
      `start/freelance-visa.mdx` (currently €1,612.53 a month or €232,204, valid since 1 July 2025). Also check the
      fees in §§ 45, 46 AufenthV.
- [ ] **August 2027**: move the filing-deadline examples to the 2027 tax year (see above).
- [ ] **Autumn 2027**: `freelancer-numbers.mdx` becomes the 2028 page: new title, columns 2027 | 2028, new
      cabinet figures (social insurance in October, health ministry average rate by 1 November).
- [ ] **Late 2027**: e-invoicing. Issuing becomes mandatory for everyone on 1 January 2028; check for new BMF letters
      and update `taxes/invoice.mdx`, `taxes/freelancer-taxes.mdx`, `freelancer-numbers.mdx`.

## Site and launch tasks (no fixed date)

- [ ] **#6 tax registration questionnaire**: published 2026-11-27 without screenshots. Optional: add the ELSTER
      screenshot later (see "Open tasks" in `ARTICLES.md`).
- [ ] **Contact form**: configured 2026-11-19 (site key, both secrets, addresses). Send a test message through the
      live form after the next deploy; if it fails, check the Worker logs in the Cloudflare dashboard for the Brevo error.
- [x] **Empty hubs**: solved by `getActiveHubs()` (hubs without a published article are hidden and not built).
- [ ] **Search engines**: Google Search Console and Bing Webmaster Tools, submit `sitemap-index.xml`.
- [ ] **Affiliate programs** (Accountable and Norman done). Join the ones mentioned in published comparisons, then send
      the links so they can go into `src/data/links.ts` and get provider cards:
  - [ ] Kontist (business account and tax service) — `banking/business-bank-accounts`, `taxes/accounting-software`
  - [ ] Qonto — `banking/business-bank-accounts`
  - [ ] Finom — `banking/business-bank-accounts`
  - [ ] N26 Business — `banking/business-bank-accounts`
  - [ ] sevdesk — `taxes/accounting-software`
  - [ ] Sorted — `taxes/accounting-software`
  - [ ] Taxfix, Wundertax, WISO Steuer, smartsteuer — `taxes/tax-software`
  - [ ] Optional, for the "Other options" section: Holvi, FYRST, Revolut Business, Wise Business
  - [ ] Feather (insurance) — `health-insurance/public-vs-private` (`/go/feather` still points to the plain homepage)
- [ ] **Newsletter**: choose a provider and set `newsletterAction` in `src/data/site.ts` (the signup is hidden until
      then).
- [ ] **Author photo**: add `src/assets/author.jpg` (see the comment in `src/data/site.ts`).
- [ ] **Cloudflare WAF**: custom rule blocking `/wp-`, `.php`, `xmlrpc`, `/.env`, `/.git` scans (optional).
- [ ] **README.md "Before launch"**: out of date (robots.txt, author, Impressum are done); tidy it up.
- [ ] **Git**: older commits use the work email address; decide whether to rewrite them. Consider
      `IdentitiesOnly yes` for the `github-personal` host in `~/.ssh/config`.
