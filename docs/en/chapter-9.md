# Chapter 9 · Case Studies

> **How to use:** 15 real operational scenarios with full analysis. After completing Chapters 1–8, treat each case as a self-test — judge independently first, then read the analysis.

---

## Case 01 · Normal Delivery, First Attempt Success

**Scenario:** Parcel transfers from Gateway to delivery station, scanned onto driver route, delivered successfully same day.

**Status timeline:**
```
190 → 199 → 195 → 200 → 202 → 203 ✓
```

**Key nodes:**

| Status | Action | Points |
|--------|--------|--------|
| 200 | Warehouse scan, route assignment | Three checks before scan |
| 202 | Driver departs, system update | Mutual verification at outbound |
| 203 | Upload qualified POD immediately | All five POD standards |

**Takeaway:** Ideal path = highest efficiency. High success rate depends on accurate 200 scanning/routing and disciplined 202 driver behavior.

---

## Case 02 · First Failure, Second Attempt Success

**Scenario:** First attempt fails (customer not home); rescheduled next day and delivered successfully.

**Status timeline:**
```
202 → 231 → 211 → 202 → 203 ✓
```

**Key nodes:**

| Status | Action | Points |
|--------|--------|--------|
| 231 | Record "no one home," same-evening 211 | Reason cannot be blank |
| 211 | Supervisor: first failure, can re-dispatch | Same-day assessment — no backlog |
| 202 | Reschedule next day | Confirm second attempt in system |
| 203 | Deliver next day, qualified POD | Same standards |

**Takeaway:** First failure ≠ undeliverable. Supervisor must assess reason and re-enter next-day batch. Any 211 undispensed over 24 hours = operational backlog.

---

## Case 03 · Two Failures, Mandatory 213

**Scenario:** Two delivery failures (customer unreachable), forced into 213 awaiting disposition.

**Status timeline:**
```
202 → 231 → 211 → 202 → 232 → 211 → 213
```

**Key nodes:**

| Status | Action | Points |
|--------|--------|--------|
| 231 | First failure, reason, same-evening 211 | Standard return flow |
| 202 (2nd) | Warehouse schedules next-day delivery | Confirm second attempt in system |
| 232 | Second failure, same-evening 211 | Delivery limit reached |
| 213 | Supervisor confirms storage, scan 213, categorize | Apply "Do Not Sort" label |

**Follow-up:** Assess second delivery eligibility (customer contact). If none, start RTS.

**Takeaway:** After two failures, any further regular delivery violates policy. Must go through 213 then formal second delivery or RTS.

---

## Case 04 · Wrong Route (219)

**Scenario:** Scan reveals destination not in this station's delivery area.

**Status timeline:**
```
195 (from other Gateway) → wrong route found → 219 → return Gateway → correct station
```

**Key steps:**

1. System alerts area mismatch at scan — stop immediately
2. Mark 219, register wrong-route log
3. Physical mark, wrong-route return zone
4. Return to Gateway, confirm receipt

**Takeaway:** Wrong route mistakenly in local flow wastes capacity and delays customer. Discover-and-handle immediately is minimum standard.

---

## Case 05 · Wrong Address Found in WR Batch Check

**Scenario:** WR batch check before dispatch finds clearly invalid address.

**Status timeline:**
```
195 → WR batch check → address invalid → 991 → next scan → 213 → RTS
```

**Key steps:**

1. Enter WR batch, verify parcel by parcel
2. Confirm invalid, mark 991 in system
3. Next scan auto → 213 — no second manual judgment
4. After 213, start RTS

**Takeaway:** WR batch is the critical line preventing invalid addresses entering delivery. Skipping it doubles resource waste when address fails in the field.

---

## Case 06 · Damaged Parcel Inbound

**Scenario:** Severe outer packaging damage, partial contents exposed at inbound scan.

**Status timeline:**
```
200 (damage at scan) → stop → photograph → 213 (damaged zone)
```

**Key steps:**

1. Stop — do not scan into regular batch
2. Photos (tracking # + damage + goods, min. 3)
3. Enter damage description in system
4. 213 to damaged zone, "Do Not Sort" label
5. Notify supervisor for compensation decision

**Takeaway:** Identify damage before inbound scan. Delivering damaged goods escalates complaints and compensation beyond non-delivery.

---

## Case 07 · Lost Parcel (207)

**Scenario:** Investigation confirms loss; upstream completed compensation; system marks 207.

**Status timeline:**
```
218 (inactive 4+ days) → cannot recover → 207 (KA account) → closed
```

**Key steps:**

1. Receive 207 notice, mark in warehouse system
2. Check for physical parcel — if found, report immediately
3. Confirm no delivery — 207 prohibits any dispatch
4. Provide historical operation records for accountability

**Takeaway:** 207 is applied by upstream after compensation. Warehouse cooperates with verification only. Delivering 207 is serious violation (customer already compensated).

---

## Case 08 · Second Delivery Success (220 → 228)

**Scenario:** Two failures then 213; customer contacts CS with new address; second delivery succeeds.

**Status timeline:**
```
213 → 220 (Open Case, new #) → 202 → 228 ✓
```

**Key steps:**

1. CS confirms new address with written record
2. Incident Management — warehouse, find parcel within 2 months
3. Open Case, system generates new number
4. New label on parcel; log original ↔ new mapping
5. New number in 202 batch; on success update 228

**Takeaway:** Second delivery requires verified customer contact and reliable address fix. Without CS record, another failure creates accountability disputes.

---

## Case 09 · Second Delivery Fails Again, Permanent Storage

**Scenario:** Second delivery (220) fails again; permanent 213 storage.

**Status timeline:**
```
220 → 202 → failure → 211 return → 213 (permanent)
```

**Decision:** No further delivery eligibility. Mark permanent storage; log "second delivery failed, permanent storage."

**Follow-up:** Per policy — RTS (if timing allows) or 30+ day batch processing.

**Takeaway:** Second delivery is the last chance — assess thoroughly before arranging. Casual second delivery that fails again wastes resources and complicates management.

---

## Case 10 · Full RTS Flow (233 → 234 → 230)

**Scenario:** Two failures, 213, no second delivery eligibility; complete RTS.

**Status timeline:**
```
213 → 233 → 234 → 230 ✓
```

**Key steps:**

| Status | Action | Points |
|--------|--------|--------|
| 233 | Initiate return in system | RTS clock starts |
| Organize | Verify count, **no** "Do Not Sort" | RTS doesn't need label |
| 234 | After actual departure | Cannot mark 234 before leaving |
| 230 | After upstream confirms | Wait for confirmation |
| Log | All dates and recipient | Complete audit trail |

**Takeaway:** 233→234→230 must follow actual operations. Early status marks distort data and upstream judgment.

---

## Case 11 · Inactive Parcel Investigation (218)

**Scenario:** No tracking update 4+ days; system triggers 218.

**Status timeline:**
```
202 (last event) → 4+ days no update → 218 → investigation
→ found → re-scan, resume
→ not found (72h) → 207
```

**Investigation:**

1. Query last scan node (time + location + operator)
2. Contact that warehouse or driver for physical status
3. Found → re-scan, resume flow
4. Cannot confirm within 72h → report supervisor, 207 process

**Takeaway:** Inactive resolution depends on complete scan records. Incomplete operator logs greatly increase investigation difficulty.

---

## Case 12 · Customer Refusal, Direct RTS

**Scenario:** Customer explicitly refuses at door.

**Status timeline:**
```
202 → refused → 211 (reason: refused) → 213 → 233 → 234 → 230 ✓
```

**Key points:**

- Driver must select "Refused" — not substitute another reason
- Refusal doesn't use 231/232 sequence but still 211 return then 213
- Warehouse: no re-dispatch evaluation — **direct RTS**
- If dispute (customer claims product issue), notify supervisor, detailed notes

**Takeaway:** Refusal is explicit rejection — don't treat as "couldn't deliver" and re-dispatch. Correct RTS path saves wasted capacity.

---

## Case 13 · Address Corrected, Successful Delivery

**Scenario:** Address error found in WR batch, corrected before 195 line-drawing, normal flow, delivered.

**Status timeline:**
```
195 → WR check → address fixed → 200 → 202 → 203 ✓
```

**Key points:**

- Correction before 195 line-drawing — that's the time window
- Correction from reliable source (CS, address DB) — no guessing
- After fix, normal 200 scan — no special flag needed
- All corrections retained in system

**Takeaway:** WR batch fixes address at lowest cost before delivery exposes higher downstream cost.

---

## Case 14 · Damage Discovered In Transit

**Scenario:** Driver finds damage en route, contents exposed.

**Status timeline:**
```
202 (departed) → damage found → stop delivery → 211 return → 213 (damaged)
```

**Key steps:**

1. Stop delivery immediately — do not deliver damaged parcel
2. Select "Damaged" as failure reason in app
3. Photo at discovery location (include vehicle context)
4. Same-day return, 211, explain, hand off per damaged standards
5. Warehouse 213 per Chapter 5

**Takeaway:** Driver must not deliver damaged goods even if customer might accept — worse compensation position. Document, return, supervisor decides.

---

## Case 15 · Over 30-Day Hold Batch Processing

**Scenario:** Inventory count finds 213 parcels held 30+ days; batch disposition required.

**Status timeline:**
```
213 (30+ days) → batch confirm → "Do Not Sort" labels → RTS → 230 ✓
```

**Batch steps:**

1. Weekly sort 213 by inbound date, identify overdue
2. Check customer contact / second delivery requests — none → overdue handling
3. Batch "Do Not Sort" labels (all overdue non-RTS)
4. Supervisor written approval, batch RTS
5. Complete 233→234→230, update log

**Takeaway:** Overdue stock = management failure. Best prevention is daily 211 disposition — don't let parcels sit in 213 without plan. Periodic count is backup, not primary control.

---

> **Quick reference:** [Appendix A · Life Cycle Diagram →](/en/appendix-lifecycle)
