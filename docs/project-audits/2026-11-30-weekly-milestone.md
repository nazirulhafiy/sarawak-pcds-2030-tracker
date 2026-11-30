# Weekly milestone audit — 2026-11-30

- Audit run ID: `2026-11-30-weekly-milestone`
- Reviewer: Cursor Cloud Agent (`bc-f00b283e-4bfd-51bd-9d00-928c71ba85bf`)
- Publication mode: `preview_merge`
- Scope: 4 Stage A accepts after independent Stage B URL reopen
- Branch: `cursor/weekly-milestone-2026-11-30-85bf` based on `preview` @ `d2f2492`

Search syntheses were discovery only. Stage B implemented only the reopened, accepted claims below.

## Stage B accepted field changes

| Card | Change | Key opened URLs |
| --- | --- | --- |
| One-Stop Early Intervention Centre (OSEIC) Miri | Soft opening 24 Nov 2026. Ops milestone done. Status Operational. Summary and sources refreshed. | https://www.utusanborneo.com.my/2026/11/24/perkhidmatan-intervensi-awal-untuk-kanak-kanak-berkeperluan-khas-diperluas-fatimah ; https://www.theborneopost.com/2026/11/25/sarawak-eyes-more-early-intervention-centres-by-2030/ |
| Sarawak Artificial Intelligence Centre (SAIC) | Done MoU milestone for planned Sarawak Quantum Safe Centre (2026-10-06). Blueprint stays open. Centre not treated as launched. | https://asean.newsroom.ibm.com/Sarawak-AI-Centre-and-IBM-to-Establish-Quantum-Safe-Centre ; https://www.theborneopost.com/2026/10/07/saic-ibm-malaysia-join-forces-to-establish-sarawak-quantum-safe-centre/ |
| Tanjung Embang Deep-Sea Port | Done SPA Special Area Plan approval (2026-08-26) covering the deep-sea port. 2027 physical works and 2032 ops stay open. Oct 21 task force stays on KLCH card (not duplicated). | https://dayakdaily.com/tanjung-embang-the-aerotropolis-that-could-redraw-sarawaks-economic-geography/ |
| KUTS — Kuching Urban Transportation System | Evidence enhancement: Premier pilot-window sources (Malay Mail 12 Nov; DayakDaily 23 Nov). Open 2026-Q4 ART pilot stays incomplete. | https://www.malaymail.com/news/malaysia/2026/11/12/sarawak-targets-year-end-pilot-launch-for-art-service-on-rembus-northbank-route-says-abang-johari/243008 ; https://dayakdaily.com/hydrogen-powered-art-service-between-samarahan-kuching-expected-by-early-january-says-premier/ |

## Held / Conflict (not applied)

| Card | Note |
| --- | --- |
| Coastal Road Network and Second Trunk Road (CSTR) — Limbang date | UKAS Dec 2026 public-opening target versus JKR package Q1 2027 |
| Miri CCGT Power Plant | Card RM2 billion versus UKAS/DUN RM2.5 billion |
| Selangau Pig Farming Area | Card RM300 million versus Oct 2026 DUN RM200 million |
| New Kuching International Airport | Premier early-2027 physical works versus SAP airport construction 2030–2035 |
| PETRONAS Kasawari CCS | 2027 injection versus 2028 storage |
| Sarawak-Sabah Link Road | Phase 2 open 2030 on card versus 2029 news |

## Stage B refinement

Tanjung Embang Stage A also proposed the Oct 21 coordinating task force on the port card. Stage B reopened Borneo Post 21 Oct 2026 and confirmed the task force is overall Tanjung Embang coordination already recorded on Kuching Low-Carbon Hub. Port card receives SPA only.

## Implementation

`LAST_UPDATED` set to `2026-11-30`. Bahasa Melayu summaries and milestones updated for OSEIC, SAIC, and Tanjung Embang. Update-history entries added for all four cards. `docs/data-methodology.md` current-value line, weekly pointer, and selected source-map notes updated.

## Checks

```
npm run check:content
npm run lint
npm run build:preview
git diff --check
```
