# Chapter 4 · Problem Parcel Management

> **Learning Goal:** Master complete identification and handling standards for problems discovered before and after dispatch, and make accurate judgments in any exception scenario.

---

## 4.1 Two Types of Problem Scenarios

Parcels deviating from the normal path fall into two situations with different discovery timing and disposition logic:

```
Scenario 1: Found before dispatch     Scenario 2: Failed after dispatch
(scan / inbound stage)                  (driver departed, then returned)
        ↓                                       ↓
  219  Wrong route                      231  First delivery failure
  WA   Wrong address                    232  Second delivery failure
  Damaged parcel                        211  Returned, awaiting warehouse decision
  218  Inactive parcel
  207  Lost parcel
```

**Core principle: every problem parcel must have a clear disposition conclusion — no indefinite intermediate status without follow-up.**

---

## Scenario 1: Problems Found Before Dispatch

---

## 4.2 Wrong Route Parcel (Status 219)

**Status Name:** 219 Found Wrong Route

**Definition:** Warehouse receives a parcel not belonging to this station's delivery area, usually due to upstream sorting error.

**Disposition flow:**

```
Discover wrong route (system alert at scan / manual check)
    ↓
Stop all other operations immediately
    ↓
Update system to 219
    ↓
Register in wrong-route log
(tracking # · discovery time · correct warehouse)
    ↓
Physical marking, place in wrong-route pending return area
    ↓
Arrange return to Gateway for re-sorting
    ↓
Confirm Gateway receipt, complete record
```

::: warning Note
- Wrong-route parcels **must not** enter this station's delivery flow — handle immediately upon discovery
- Daily wrong-route count must be reported to track upstream sorting quality
:::

---

## 4.3 Wrong Address Parcel

**Definition:** Recipient address on the waybill has clear errors preventing normal delivery.

**Timing:** Must be completed in **Select Batch · WR batch check before 195 line-drawing** — last interception opportunity before entering delivery flow.

**Disposition flow:**

```
Select today's WR (Wrong Address) batch in Select Batch
    ↓
Verify address accuracy parcel by parcel
    ↓
   ┌──────────────────────────────┐
   │     Can the address be fixed? │
   └──────────┬───────────────────┘
              ↓
   ┌──────────┴──────────┐
   ↓                     ↓
Correctable          Not correctable
   ↓                     ↓
Update correct         Mark status 991
address in system          ↓
(with reliable source)     Next scan auto → 213
   ↓                     → Start RTS
Enter normal delivery
```

::: tip After 991, no second manual judgment needed
Once marked 991, the next scan automatically moves the parcel to 213 — no manual re-intervention required.
:::

---

## 4.4 Damaged Parcel

**Definition:** Physical damage to outer packaging or contents, including tears, deformation, liquid leak, or exposed goods.

::: danger Core principle
Damaged parcels **must not enter delivery flow regardless of address correctness** — go directly to 213 storage with documentation.

Delivering damaged goods to customers is far worse than non-delivery — complaints escalate from "parcel not arrived" to "received damaged goods," with typically higher compensation.
:::

**Disposition flow:**

```
Discover damage (at scan / in transit / on return)
    ↓
Stop all delivery-related operations immediately
    ↓
Photo documentation
(tracking # front + damage area + goods condition, min. 3 photos)
    ↓
Enter damage description in system
    ↓
213 storage, place in damaged parcel zone
Apply "Do Not Sort" label
    ↓
Notify supervisor → supervisor decides compensation investigation
```

---

## 4.5 Inactive Parcel (Status 218)

**Status Name:** 218 Scanned Parcel Not Found

**Definition:** Parcel has **no status change for over 72 hours**; system auto-marks as inactive.

**Inactive does not mean lost, but immediate verification is required.**

**Disposition flow:**

```
Discover 218 inactive parcel
    ↓
Query last scan node in system
(time · location · operator)
    ↓
Contact last scan node's warehouse or driver
    ↓
   ┌──────────────────────────┐
   │      Investigation result? │
   └──────────┬───────────────┘
              ↓
   ┌──────────┴──────────┐
   ↓                     ↓
Parcel found           Not found
   ↓                     ↓
Re-scan into system    Report supervisor
Resume normal flow     Start lost investigation (→ 207)
```

**Investigation SLA:** preliminary check within **48 hours** of discovery; disposition conclusion within **72 hours**.

---

## 4.6 Lost Parcel (Status 207)

**Status Name:** 207 Parcel Lost

**Definition:** Investigation confirms physical parcel cannot be recovered; compensation completed by upstream account (KA).

::: warning Prohibited operations
207 means compensation is complete. Last-mile stations **must not** arrange any delivery for 207 parcels.

If physical 207 parcel is found in warehouse, report to supervisor immediately for upstream coordination.
:::

---

## Scenario 2: Returns After Delivery Failure

---

## 4.7 Failure Status System

The system records delivery failure count and stage through:

| Code | Name | Business Meaning | Trigger |
|------|------|----------------|---------|
| **231** | Failed Delivery Retry 1 | First delivery failure | Driver confirms undeliverable after first attempt |
| **232** | Failed Delivery Retry 2 | Second delivery failure | Driver confirms undeliverable after second attempt |
| **211** | Return Office For Transit | Return to delivery station | Driver brings parcel back, completes return registration |

::: danger Core rule
Each parcel allows **at most two formal delivery attempts**. After both fail, parcel **must** enter 213 storage — no further regular delivery scheduling.
:::

---

## 4.8 Driver Standards (When Delivery Fails)

When delivery fails, the driver must strictly follow:

### Step 1: Select failure reason (required)

Failure reason is the warehouse's sole basis for next disposition — cannot be blank.

| Failure Reason | Applicable Scenario |
|----------------|---------------------|
| No one home | No phone answer, no doorbell, no valid agent |
| Address issue | On-site address doesn't match label, cannot locate |
| Access denied | Gated community, building access blocked |
| Refused | Customer explicitly refuses at door |
| Damaged | Damage discovered during delivery |

### Step 2: Update failure status

- First failure → **231**
- Second failure → **232**

> Some systems may skip 232 and go directly to 211 on second failure. Follow actual system; rules unchanged.

### Step 3: Update 211 same evening to prevent inactivity

After completing deliveries that day, driver must update all undelivered parcels to **211** the same evening — not wait until next morning return.

::: warning Why same-evening 211?
Without 211, status remains at 202 or 231/232, easily triggering 72-hour inactivity. Inactivity is a core KPI (Inactivity Rate-72H) requiring costly manual tracking per parcel.
:::

### Step 4: Return next morning before picking up today's parcels

Physical parcels must return next morning before picking up that day's load, moved to designated return area. **Drivers who haven't completed return cannot receive that day's tasks.**

---

## 4.9 Warehouse Disposition (After Receiving 211 Returns)

> This decision tree is also in [Appendix B: Decision Trees](/en/appendix-decision).

::: warning Timing requirement
All 211 returns must have disposition decided **before next day's delivery batch closes** — no backlog over 24 hours.
:::

```
Receive 211 return parcel
        ↓
Review failure reason (blank records require accountability)
        ↓
    ┌──────────────┬──────────────┬──────────────┐
    ↓              ↓              ↓              ↓
No one home    Address issue   Refused        Damaged
    ↓              ↓              ↓              ↓
First failure? Address review  Start RTS      Direct 213
    ↓           process         (Ch.6)         Log exception
  Yes → reschedule
  No → mandatory 213
```

| Situation | Disposition |
|-----------|-------------|
| First failure, no one home | Reschedule next day (→ 202) |
| First failure, address issue | Address verification flow (see §4.3) |
| Two failures, any reason | Mandatory 213 storage |
| Customer clearly refused | Skip re-dispatch, start RTS directly |
| Damage found in transit | 213 storage, log exception, assess compensation |

---

## 4.10 Escalation Scenarios

Report to supervisor immediately; operators must not self-dispose:

| Situation | Why escalate |
|-----------|--------------|
| Return count doesn't match outbound records | Parcel loss risk — verify immediately |
| Same address fails twice for "address issue" | Possible systemic data error — submit address review |
| Customer contacts CS after failure record | Warehouse and CS must coordinate — no unilateral re-dispatch |
| Abnormal status (should show but doesn't) | Contact system support |

---

## 4.11 Problem Parcel Quick Reference

| Type | When Identified | First Step | Final Destination |
|------|-----------------|------------|-------------------|
| Wrong route (219) | At scan | Stop ops, mark 219 | Return to Gateway |
| Wrong address (fixable) | WR batch check | Update address in system | Normal delivery |
| Wrong address (not fixable) | WR batch check | Mark 991 | 213 → RTS |
| Damaged | Scan / transit / return | Stop ops, photograph | 213, compensation review |
| Inactive (218) | 72h no update | Check last scan node | Found → resume; not found → 207 |
| Lost (207) | Upstream mark | Report supervisor | Closed — no delivery |
| Delivery failure (231/232) | After dispatch | Record reason, update status | 211 → re-dispatch or 213 |

---

## 4.12 Self-Assessment

**Q1: Parcel destination isn't this station's area — first step?**

::: details Answer
Stop immediately, mark 219, register log, place in wrong-route return area, arrange Gateway return. Do not scan into this station's delivery flow.
:::

**Q2: Damaged parcel has correct address — should you try delivery?**

::: details Answer
No. Damaged parcels must not enter delivery regardless of address — go directly to 213 with photos.
:::

**Q3: Why must driver update 211 same evening, not next morning?**

::: details Answer
Without 211, status stays at 202/231/232; over 72 hours triggers 218 inactivity — a core KPI requiring costly manual tracking.
:::

**Q4: Two delivery failures, customer unreachable — what next?**

::: details Answer
232 → 211 return, mandatory 213 storage, assess second delivery eligibility. If none, start RTS (Chapter 6).
:::

---

> **Next:** [Chapter 5 · Storage Management (213) →](/en/chapter-5)
