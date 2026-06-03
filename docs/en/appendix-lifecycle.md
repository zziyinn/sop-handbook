# Appendix A · Life Cycle Diagram

> **Purpose:** Quick reference to locate a parcel's current stage and next action direction.

---

## A.1 Responsibility Boundary Overview

```
══════════════════════════════════════════════════════════
  Network transportation phase (not last-mile responsibility)
══════════════════════════════════════════════════════════

  190  Order Received      Upstream creates order
        ↓
  199  Gateway Transit     Arrives at major hub (EWR / JFK, etc.)
        ↓
  195  Gateway Transit Out Departs hub toward delivery station
        ↓
  ▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼▼
     Handover: Upstream → Last-mile delivery station
  ▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲▲

══════════════════════════════════════════════════════════
  Last-mile phase (station full responsibility)
══════════════════════════════════════════════════════════
```

---

## A.2 Complete Last-Mile Life Cycle

```
         Parcel arrives at delivery station
               ↓
    ┌──────────────────────────────────┐
    │   Exception routing (pre-scan)    │
    │  219  Wrong route  → Return Gateway│
    │  WA   Wrong addr   → WR → 991      │
    │  Damaged          → Direct 213     │
    │  207  Compensated → Closed         │
    └────────────────┬─────────────────┘
                     ↓ (normal)
              200  Parcel Scanned
              Warehouse scan, route assign
                     ↓
              202  In Transit
              Driver departs
                     ↓
         ┌───────────┴───────────┐
         ↓                       ↓
   203  Delivered ✓          Delivery failed
   Success + qualified POD        ↓
                          ┌──────────────────┐
                          │ 231  First failure  │
                          │ 232  Second failure │
                          └──────┬───────────┘
                                 ↓
                          211  Return Office
                          Driver returns, await decision
                                 ↓
                    ┌────────────┴────────────┐
                    ↓                         ↓
               Can re-dispatch            Enter 213
               (after first failure)       Send To Storage
               Re-batch → 202              (buffer, not end)
                    ↓                         ↓
               Two failures              ┌───────┴───────┐
               Force → 213              ↓               ↓
                                    RTS (priority)   Second delivery
                                     ↓               (when eligible)
                                233 Initiated   220 Second Delivery
                                     ↓          New tracking #
                                234 In Transit       ↓
                                     ↓          202 → 228 ✓
                                230 Completed ✓
                                 Return done
```

---

## A.3 Three Final Outcomes

| End Status | Name | Meaning |
|------------|------|---------|
| **203** | Delivered | Successfully delivered to customer |
| **228** | Second Delivered | Second delivery success |
| **230** | RTS Completed | Successfully returned to sender |

**Any parcel not reaching one of these three is an unresolved problem.**

---

## A.4 Key Intermediate Status Quick Reference

| Status | Name | Key Meaning | Notes |
|--------|------|-------------|-------|
| 211 | Return Office For Transit | Awaiting decision, not final | Disposition within 24 hours |
| 213 | Send To Storage | Buffer, not endpoint | Must have follow-up plan |
| 218 | Scanned Parcel Not Found | Inactive — investigate | Conclusion within 72 hours |
| 219 | Found Wrong Route | Wrong area — return immediately | Must not enter local flow |

---

> Back to [Home](/en/) · [Next: Appendix B · Decision Trees →](/en/appendix-decision)
