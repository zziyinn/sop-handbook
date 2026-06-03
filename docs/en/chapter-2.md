# Chapter 2 · Delivery Preparation

> **Learning Goal:** Understand the complete preparation process from parcel arrival to driver dispatch, and master the operating standards and sequence logic of each step.

---

## 2.1 Overview

After a parcel completes status 195 (departed from the gateway) and arrives at the delivery station, five steps must be completed in order before the driver officially departs (status 202):

```
Parcel arrives at station
     ↓
① WR Batch Check — Screen for bad addresses, last chance before route drawing
     ↓
② Route Line-Drawing (195) — Assign sequence numbers by shortest-distance logic
     ↓
③ Route Number → Scan Number conversion — Generate driver pickup reference
     ↓
④ Driver scans to confirm pickup (200) — Status update triggered
     ↓
⑤ Dispatch — Station assigns parcels to each driver's app
     ↓
202  In Transit (driver departs, delivery begins)
```

**These five steps are fixed in sequence and cannot be reordered.** Any error in one step compounds in every step that follows.

---

## 2.2 Step 1: WR Batch Check (Address Verification)

**Timing: Must be completed before route line-drawing begins. Cannot be skipped.**

This is the last opportunity to intercept bad-address parcels before they enter the delivery flow. Once a parcel enters route line-drawing and is assigned to a driver, the cost of discovering an address problem multiplies significantly.

**Procedure:**

```
Enter Select Batch → Select today's WR (Wrong Address) batch
     ↓
Verify address accuracy parcel by parcel
     ↓
   ┌──────────────────────────────┐
   ↓                              ↓
Address correctable          Address invalid
   ↓                              ↓
Update correct address         Mark status 991
in system                          ↓
   ↓                         System auto-routes
Enter normal delivery flow    to 213 on next scan
                              Initiate RTS
```

::: warning Operating Requirement
Address corrections must be based on reliable evidence (customer service records, address database verification). Correction by assumption is prohibited. All corrections must be recorded in the system.
:::

---

## 2.3 Step 2: Route Line-Drawing

After WR batch check is complete, the system performs route planning for all valid parcels for the day.

**Line-drawing logic:** Based on the **shortest-distance-between-two-points principle**, the system automatically sequences parcels on the same route and generates an optimized delivery order. After line-drawing, each parcel is assigned a **route number** representing which route it belongs to and its sequence position on that route.

```
Valid parcels for the day (WR check complete)
     ↓
System auto-sorts by shortest-distance principle
     ↓
Each parcel assigned a route number
(Route + sequence position)
```

---

## 2.4 Step 3: Route Number → Scan Number

After line-drawing, route numbers are converted into **scan numbers**, which serve as the driver's pickup reference.

```
Route Number (route planning identifier)
     ↓  System converts
Scan Number (driver pickup reference)
```

---

## 2.5 Step 4: Driver Scans to Confirm Pickup (Status 200)

**Status name:** 200 Parcel Scanned

The driver scans each scan number to confirm receipt of the corresponding parcel. Each scan records that the parcel has been received by the driver, and the status updates to **200**.

**Three business functions of status 200:**

**First: Confirming pickup responsibility**

The driver's scan is their formal confirmation of receipt. From this moment, the driver bears primary responsibility for the parcel's safety and delivery outcome.

**Second: Activating customer tracking**

After status 200, customers can see "parcel has arrived at the delivery station" in their tracking. Unscanned parcels leave the last tracking event at 195, easily triggering lost-parcel complaints.

**Third: Enabling dispatch**

Completing status 200 scanning is a prerequisite for dispatch. Parcels not yet scanned cannot be assigned to a driver's terminal.

::: tip Operating Standard
Drivers must scan parcel by parcel. Proxy scanning or bulk-skipping is prohibited. The scanned count must match the actual number of parcels collected.
:::

---

## 2.6 Step 5: Dispatch

After all parcels complete status 200 scanning, the station operations team executes **dispatch**, formally assigning each route's parcels to the corresponding driver's terminal (app).

After the driver's app receives the complete day's parcel list, the driver verifies and officially begins delivery — status updates to **202 In Transit**.

```
200 scanning complete
     ↓
Station executes dispatch
     ↓
Driver app receives today's parcel list
     ↓
Driver verifies and confirms
     ↓
202  In Transit (delivery begins)
```

::: warning Pre-Departure Confirmation
| Item | Responsible Party |
|------|------------------|
| Parcel count matches app list | Station + Driver |
| Scanner / App is functioning | Driver |
| Special handling instructions communicated | Supervisor |

If a count discrepancy is found, it must be resolved on the spot. Departure with unresolved discrepancies is prohibited.
:::

---

## 2.7 Delivery Success Rate: Core Efficiency Metric

**Delivery Success Rate = Day's 203 count ÷ Day's 202 count × 100%**

This is the most core daily efficiency metric for last-mile operations.

The key observation checkpoint is **23:59 on the same day** (see Chapter 8, On-time Rate definition). If the rate falls below target, initiate same-day root cause analysis:

- Is there a specific route with concentrated failures?
- Were any address problems missed in the WR batch check?
- Were there any anomalies in the line-drawing or dispatch process?

The quality of the delivery preparation phase directly determines the upper limit of the delivery success rate.

---

## 2.8 Common Operating Errors

| Error | Consequence | Prevention |
|-------|-------------|------------|
| Skipping WR batch check before line-drawing | Bad-address parcels enter delivery flow | WR check is mandatory before line-drawing |
| Failing to screen for damaged / wrong-route parcels before line-drawing | Exception parcels enter routes and leave with drivers | Inspect for exceptions during intake |
| Proxy scanning or skipping scans | Actual count doesn't match system — ghost parcels appear | Parcel-by-parcel scanning, no proxy scanning |
| Parcel missing from scan after dispatch | Parcel doesn't appear in driver's app, cannot be delivered that day | Verify total scan count matches intake count before dispatch |
| Departing with unresolved count discrepancy | Cannot resolve in the field, forced return | All discrepancies must be resolved before departure |

---

## 2.9 Self-Assessment

**Q1: When must the WR batch check be completed? Why is this timing critical?**

::: details Answer
It must be completed before route line-drawing begins. Once parcels enter the route-drawing process and are assigned to drivers, fixing address problems becomes exponentially more costly. WR check is the last opportunity to intercept bad-address parcels before they enter the delivery flow.
:::

**Q2: Who triggers status 200? What does it mean?**

::: details Answer
The driver triggers it by scanning the scan number. It confirms the driver has formally collected the parcel, activates customer-visible tracking, and is a prerequisite for the dispatch operation.
:::

**Q3: What is the core principle of route line-drawing?**

::: details Answer
The shortest-distance-between-two-points principle. The system uses this to automatically sequence parcels on the same route, generating the optimal delivery order to minimize total travel distance.
:::

---

> **Next:** [Chapter 3 · Delivery Operations →](/en/chapter-3)
