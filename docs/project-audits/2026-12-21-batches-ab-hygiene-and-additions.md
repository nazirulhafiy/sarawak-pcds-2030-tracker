# Batches A and B hygiene and card additions — 21 December 2026

- Review date: 2026-12-21
- Reviewer: Cursor Cloud Agent on behalf of the tracker owner
- Review type: event-driven data hygiene, source upgrade, and new-project proposal
- Base: `origin/preview` `9fbc12b3446dc65f5971dff6ef87f570ce6d7e6d`
- Scope: Batch A data hygiene and Batch B live-card additions. Batch C UX/code work is out of scope.
- `LAST_UPDATED`: `2026-12-21`

Held weekly Conflicts were not rewritten: Limbang Dec versus JKR Q1 2027; NKIA construction window; Miri CCGT RM2 billion versus RM2.5 billion; Kasawari 2027 versus 2028; SSLR Phase 2 2029 versus 2030; Selangau RM300 million versus RM200 million; Pan Borneo WP11 open date 2028-12-31 versus DanaInfra 2029; H2ornbill cancel versus Premier deferred wording.

## Batch A — Data hygiene

### Special Needs Community Centre

- Current dashboard identity: Social Services; `Special Needs Community Centre`; `Planning`; next open milestone `Letter of award is issued`
- Decision: the open `2026-11` letter-of-award date lapsed with no November or December 2026 page confirming the award. Date changed to `TBD`; `done` stays `false`. Status stays `Planning`. Open `2028-05` Phase 1 completion stays unchanged.
- BM: milestone dates live only in `src/trackerData.js`. The BM milestone string `Surat setuju terima dikeluarkan` is unchanged.
- Discovery: June 2026 DayakDaily, Borneo Post and Sarawak Tribune pages still targeted a November 2026 letter of award. A 21 December 2026 search found no later award confirmation. JKR Sarawak tender pages returned HTTP 403 from the review environment.

### Source upgrades

Only the specified live webpages were added or replaced.

| Card | Change | Opened evidence |
| --- | --- | --- |
| Bintulu Port — State Control Handover | Added UKAS 47506, The Star 16 Sep 2026, BERNAMA 21 Jun 2026. Existing `2026-06-21` handover date left unchanged. | UKAS: Sarawak manages the port from 1 Sep 2026. The Star: legal change 1 Sep 2026; formal ceremony 16 Sep 2026; completion agreement 21 Jun 2026. BERNAMA: 21 Jun 2026 regulatory-control handover statement and cheque ceremony. |
| Sarawak Cancer Centre | Added UKAS 30949 and The Star 7 Jul 2026. | UKAS: Sarawak agreed to finance RM500 million of medical equipment. The Star: design-and-build procurement; construction expected early 2027 and completion in five years. |
| Sarawak River Aids to Navigation and Surveillance System | Added Sarawak Tribune 24 Mar 2023 and UKAS 51238. | Tribune: RM30 million Port Senari VTMS. UKAS: 299 aids to navigation installed statewide as of 31 Aug 2026; used as AtoN context only. |
| Samalaju SME Cluster | Replaced the Wayback URL with the live Borneo Post article of 20 Oct 2023. | Live page opened; Awang Tengah said Phases 1 and 2 of the Samalaju SME Cluster were complete. |
| Piasau Nature Reserve Discovery Centre | Sources unchanged. | No stronger verified official webpage was added in this batch. |
| Semenggoh Rainforest Discovery Centre | Sources unchanged. | No stronger verified official webpage was added in this batch. |
| Miri CCGT Power Plant | Sources unchanged. | No stronger verified official or turbine webpage was added in this batch. Held RM2 billion versus RM2.5 billion Conflict remains. |

### Official research PDFs

Intended research-only files:

- `docs/source-pdfs/Final Main Document_Sarawak 13th Malaysia Plan 2026-2030- FINAL.pdf`
- `docs/source-pdfs/Facts  Figures 2025 (April 2026 revision).pdf`

The Premier Department attachment URLs returned HTTP 403, “This service is currently under maintenance”, from the review environment, including a headed browser. Wayback captures exist for 18 August 2026, but playback truncated both files at exactly 5,242,880 bytes and `pdfinfo` failed. Truncated files were not committed. The existing `Facts  Figures 2025.pdf` was left unchanged. Search extracts of the official URLs were used only as research context. Neither PDF is cited on a live card.

The 13MP Main Report research extract names AirBorneo and does not mention FutureData.

### Backlog, inclusion register, FutureData

- `docs/backlog.md` reconciled to 2026-12-21.
- SIDC watch now follows the live `2027-Q3` official-launch milestone.
- OSEIC Miri is recorded as `Operational` after the 24 November 2026 soft opening.
- CSSC Bintulu operations remain open at `2027-Q1`.
- KUTS commercial ART service remains open at `2027-Q2`.
- FutureData stays `monitored_unconfirmed`. `lastReviewed` is `2026-12-21`. Follow-up is `2027-03-31`. Opened InvestSarawak wording still cites the Digital Economy Blueprint 2030, not PCDS 2030.
- AirBorneo, Sarawak Water Supply Grid, and Lingga-Banting are recorded as added live cards.
- Inclusion register active count moved from 55 to 58. Audited identities moved from 57 to 60.

## Batch B — New live cards

### AirBorneo (formerly MASwings)

- Category: Transport
- Tracked unit: programme
- Inclusion: `official_linked` from the 13MP executive summary foreword; the Main Report research extract also names AirBorneo
- Status: `In Progress`
- Lead: `AirBorneo (Sarawak Government)`
- Value: `Not disclosed`. Public pages reviewed for this card did not publish a project-specific acquisition or fleet monetary figure accepted for the value field.
- Opened sources: The Star 2 Jan 2026; FlightGlobal 5 Jan 2026; Malay Mail 16 Dec 2026; Borneo Post 16 Dec 2026; Borneo Post 22 Dec 2025, which is the cited source of the MOT 786 page.
- MOT `https://mot.sarawak.gov.my/web/subpage/news_view/786` timed out from the review environment. Search extraction of that exact URL returned the 22 Dec 2025 transition article. The live card keeps the specified MOT URL.
- Milestones: SPA 12 Feb 2025 done; acquisition and operations 1 Jan 2026 done; Kuching–Kuala Lumpur jet 20 Jul 2026 done; Kuching–Jakarta jet 13 Nov 2026 done; eight ATR 72-600 fleet modernisation open `TBD`.

### Sarawak Water Supply Grid Programme for Stressed Areas

- Category: Utilities
- Tracked unit: programme
- Inclusion: `direct` from PCDS Highlights printed pp.109-110
- Status: `In Progress`
- Lead: `Sarawak Government`, pending explicit delivery-body confirmation
- Value: `RM4 billion`, the programme investment named on DayakDaily and in the Highlights
- Sources, exactly two: DayakDaily 21 Oct 2026; Sarawak Tribune 30 Jun 2026. Both opened.
- Milestones: southern grid taking shape 30 Jun 2026 done; RM3.231 billion expended by Sep 2026 done; urban coverage above 99 percent and rural coverage 72 percent on 21 Oct 2026 done; full coverage open `TBD`.

### Lingga-Banting Paddy Granary Irrigation and Drainage Infrastructure Development Project

- Category: Commercial Agriculture
- Tracked unit: phase or package
- Inclusion: `direct` from PCDS Highlights printed p.29
- Status: `In Progress`
- Lead: `Sarawak Government`, pending explicit delivery-body confirmation
- Value: `RM153.6 million`, the Phase 1 irrigation and drainage allocation
- Opened sources: Sarawak Tribune 13 Oct 2026; TVS 13 Oct 2026; Utusan Sarawak 13 Oct 2026; Sarawak Tribune 26 May 2024; Wayback copy of Premier Department / UKAS 2182 dated 25 May 2024. The live Premier Department page returned HTTP 403 from the review environment.
- Milestones: KPKM RM153.6 million allocation May 2024 done; land acquisition began 2025 done; land acquisition completed early 2026 done; new consultant early 2027 open; farm-road and other components resume 2028 open; farm road completion 2030 open.

## Review items for Nazirul

1. Bintulu Port handover date (`2026-06-21` kept untouched while UKAS/Star/BERNAMA sources added; legal transfer took effect 1 Sep 2026, formal ceremony 16 Sep 2026).
2. Facts & Figures 2025 April 2026 revision saved under its own filename alongside the Jan 2026 edition.
3. Lead set to `Sarawak Government` on Sarawak Water Supply Grid and Lingga-Banting (pending explicit delivery-body confirmation).
4. Sarawak Water Supply Grid included on 2 verified news sources with final open milestone left `TBD`.

Review item 2 records the intended filename split. The April 2026 revision file itself was not stored in this change because the official download was blocked.

## Release checks

- `npm run check:content`
- `npm run lint`
- `npm run build:preview`
- `git diff --check`

BM parity was added for the three new cards and the three 21 December 2026 update-history entries.
