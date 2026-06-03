# Chapter 1 · Parcel Life Cycle

> **Learning Goal:** Before studying any specific procedure, build a complete understanding of the parcel life cycle and establish a clear picture of the last-mile warehouse's responsibility boundaries.

---

## 1.1 Why Start with the Life Cycle

The most common misconception in warehouse operations is thinking of the job as "updating status codes."

Status codes are tools — system records of business actions. **What determines quality is whether the operator makes the right judgment at each decision point.** And accurate judgment requires a clear understanding of the overall flow.

The purpose of this chapter: give every employee a "big-picture map" so that all the operational details in later chapters connect to a coherent framework, not isolated fragments.

---

## 1.2 Two Phases of the Logistics Network

A parcel's journey consists of two fundamentally different phases. Understanding this dividing line is the starting point for understanding your role.

### Phase 1: Network Transportation (Status 190 → 195)

**This phase is outside the last-mile warehouse's responsibility.**

The parcel is created in the upstream system, sorted through gateway facilities, and routed to the delivery station.

```
190  Order Received
     Upstream system creates the order
      ↓
199  Gateway Transit
     Parcel arrives at a major sorting facility (e.g., EWR, JFK)
      ↓
195  Gateway Transit Out
     Parcel departs the sorting facility, heading to the delivery station
      ↓
     ════════════════════════════════
      Responsibility handover: Upstream → Last-Mile Station
     ════════════════════════════════
```

All problems in this phase (parcel not arrived, routing errors, sorting delays) are the upstream network's responsibility.

### Phase 2: Last-Mile Delivery (Status 200 → Final Outcome)

**This is the last-mile warehouse's core responsibility.**

From the moment the parcel arrives at the delivery station, all responsibility belongs to the last-mile team, until the parcel reaches one of three final outcomes:

> **[203 — Successfully delivered to the customer](/en/chapter-3)**
>
> **[228 — Successfully delivered on second attempt](/en/chapter-7)**
>
> **[230 — Successfully returned to the sender](/en/chapter-6)**

This phase determines the entire customer experience. No matter how efficiently the upstream network performs, the quality of last-mile delivery shapes the customer's final impression.

---

## 1.3 The Ideal Path

Under ideal conditions, a parcel's complete journey:

```
190  Order Received      Upstream creates order
      ↓
199  Gateway Transit     Arrives at sorting facility
      ↓
195  Gateway Transit Out Departs sorting facility
      ↓
     ── Last-mile responsibility starts ──
      ↓
200  Parcel Scanned      Station confirms receipt by scanning
      ↓
202  In Transit          Driver collects and begins delivery
      ↓
203  Delivered  ✓        Customer successfully receives parcel
```

**Reality:** In actual operations, approximately **5%–10%** of parcels cannot be delivered on the first attempt. These parcels form the core of the last-mile team's daily work.

---

## 1.4 When Delivery Fails: Branch Paths

Delivery failure is an unavoidable part of normal operations. **The key is not eliminating failure, but ensuring every failure has a documented resolution.**

### Core Flow After Failure

```
202  In Transit
     Driver departs for delivery
      ↓
     Delivery fails (see Chapter 4)
      ↓
211  Return Office For Transit
     Driver returns to warehouse, awaiting decision
      ↓
     ┌─────────────────────────────────────────┐
     │              Warehouse Decision          │
     └───────────────┬─────────────────────────┘
                     ↓
       ┌─────────────┼─────────────┐
       ↓             ↓             ↓
   Re-dispatch    Enter 213    Address check
   (< 2 attempts)     ↓
       ↓          Storage 213
  Re-batch 202          ↓
  231 (1st fail)   ┌────┴────┐
  232 (2nd fail)   ↓         ↓
       ↓          RTS    2nd Delivery
  Forced to 213   Return   New tracking
                  Sender   number
```

::: warning Core Rule
Each parcel is allowed a **maximum of two delivery attempts**. After two failures, the parcel **must** enter status 213 (storage). No further standard re-dispatch is permitted.
:::

---

## 1.5 Two Paths After Status 213

Status 213 (Send To Storage) is the central holding area for problem parcels. Every parcel in 213 must eventually reach one of two paths:

**Path 1: RTS — Return to Sender**

```
213 → 233 RTS Initiated → 234 RTS In Transit → 230 RTS Completed ✓
```

**Path 2: Second Delivery**

```
213 → 220 Second Delivery → New tracking number → 202 → 228 Second Delivered ✓
```

::: tip Priority Rule
**RTS takes priority over Second Delivery.** RTS has defined timeliness requirements — delays constitute a breach of commitment to upstream clients.
:::

---

## 1.6 Complete Life Cycle Overview

> This diagram is also available in [Appendix A: Life Cycle Diagram](/en/appendix-lifecycle).

```
══════════════════════════════════════════════════
  Network Transportation Phase (Not your responsibility)
══════════════════════════════════════════════════

  190 → 199 → 195

══════════════════════════════════════════════════
  Last-Mile Delivery Phase (Your responsibility)
══════════════════════════════════════════════════

          Parcel arrives at station
               ↓
         200  Parcel Scanned
               ↓
          ┌────┴──────────────────────┐
          ↓                          ↓
      Normal parcel            Exception routing
          ↓            ┌─────────────────────────────┐
    202  In Transit    │ 219 Wrong route → Gateway    │
          ↓            │ WA  Bad address → 991 → 213  │
      ┌───┴───┐        │ Damaged → Direct 213         │
      ↓       ↓        │ 207 Compensated → Closed     │
203 Done ✓  Fail       └─────────────────────────────┘
            ↓
     211  Return (awaiting decision)
            ↓
      ┌─────┴──────┐
      ↓             ↓
  Re-dispatch    Storage 213
  (< 2 attempts)      ↓
  Re-enter 202   ┌────┴────┐
      ↓          ↓         ↓
  231/232       RTS    2nd Delivery
  At limit→213  233→234  220→new#
               →230 ✓   →228 ✓
```

---

## 1.7 Three Core Concepts

### Concept 1: Status 195 is Your Starting Point

Any problem occurring before 195 is handled by the upstream network. Every problem occurring after 195 is your team's responsibility — through to final resolution.

### Concept 2: Status 211 is Not an Outcome — It is a Waiting State

Status 211 (Return Office For Transit) only means the parcel has returned to the warehouse and is awaiting a decision.

**Every parcel in status 211 requires someone to take responsibility and make a disposition decision within the required timeframe.** 211 is a problem-waiting area, not a final state.

### Concept 3: Status 213 is Not a Final Destination — It is a Holding Stage

Status 213 (Send To Storage) means the parcel has temporarily exited the delivery flow, awaiting further action.

**Every parcel in 213 must eventually reach 203, 228, or 230.** 213 is a buffer zone, not a trash bin.

---

## 1.8 Self-Assessment

**Q1: A parcel shows status 211. Does this mean it has been fully processed?**

::: details Answer
No. 211 only means the parcel has returned to the warehouse and is awaiting a decision. Someone must make a disposition judgment within the required timeframe.
:::

**Q2: A parcel has failed delivery twice and is in status 232. What happens next?**

::: details Answer
Update to status 211 (return to warehouse), then enter storage 213. Then determine whether to initiate RTS or Second Delivery based on the circumstances.
:::

**Q3: What is the ultimate goal of warehouse operations?**

::: details Answer
To ensure every parcel reaches one of three final outcomes: 203 (delivered), 228 (second delivery success), or 230 (RTS complete).
:::

---

> **Next:** [Chapter 2 · Delivery Preparation →](/en/chapter-2)
