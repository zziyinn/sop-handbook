# Chapter 6 · RTS Process

> **Learning Goal:** Master RTS eligibility and priority principles, complete the full 233 → 234 → 230 workflow independently, and understand label standards and status sequencing.

---

## 6.1 Business Definition of RTS

**RTS (Return to Sender)** is a core disposition path when delivery cannot be completed.

RTS means returning undeliverable parcels to the shipper through formal process with complete documentation of the return journey.

---

## 6.2 RTS Eligibility

RTS applies when:

| Situation | Description |
|-----------|-------------|
| Two delivery failures, no second delivery eligibility | Cannot reach customer, address cannot be fixed |
| Customer explicitly refused | Refusal at door with record |
| Address verified invalid | Address doesn't exist, cannot deliver |
| Upstream return instruction | System receives return order — must execute |
| Parcel over 30 days undispatched | Per company policy — batch return |

**Not eligible for RTS:**

- Successfully delivered (203)
- In second delivery flow (220)
- Marked 207 (compensation complete)

---

## 6.3 RTS Priority Principle

::: tip Priority rule
**RTS takes priority over Second Delivery.**
:::

Reasons:

**1. Timing compliance**
RTS often has firm deadlines. Missing them breaches upstream commitments and may trigger penalties.

**2. Warehouse inventory pressure**
Timely RTS reduces backlog and frees space for normal operations.

**3. Cash flow**
Some RTS involves payment refunds — faster return means faster upstream cash recovery.

In daily disposition priority, **RTS must rank highest**, before second delivery.

---

## 6.4 Complete RTS Workflow

> Also in [Appendix B: Decision Trees](/en/appendix-decision).

```
Parcel meets RTS conditions (currently in 213)
      ↓
Initiate return in system
      ↓
Status → 233 RTS Initiated
▲ RTS clock starts here
      ↓
Organize return parcels, verify count and list
Note: RTS parcels do not need "Do Not Sort" label
      ↓
Place in RTS outbound zone
      ↓
Contact upstream for pickup or transfer
      ↓
After physical departure → 234 RTS In Transit
▲ Only after parcel actually leaves station
      ↓
Wait for upstream receipt confirmation
      ↓
After confirmation → 230 RTS Completed ✓
▲ Wait for upstream — do not close yourself
      ↓
Complete final entry in return log
```

---

## 6.5 Key Operation Notes

### Label standards

RTS parcels **do not** need "Do Not Sort" labels.

Reason: RTS parcels re-enter logistics network; upstream sorting handles by original rules. "Do Not Sort" interferes with upstream sorting.

All **non-RTS** inbound must have "Do Not Sort" labels to prevent accidental re-entry to delivery flow.

### Status sequencing

233 → 234 → 230 must follow **actual operations strictly — no skipping, no advancing early**:

| Status | When to Apply | Meaning |
|--------|---------------|---------|
| 233 | When initiating return in system | Warehouse confirmed RTS started |
| 234 | When parcel **actually handed to carrier or upstream pickup** | Parcel physically left delivery station |
| 230 | After **upstream confirms receipt** | RTS formally complete |

::: danger Prohibited
Marking 234 before parcel actually leaves, or 230 before upstream confirmation, is serious violation causing data distortion and upstream misjudgment of return status.
:::

---

## 6.6 RTS Log Requirements

Each completed RTS parcel must record:

- Original tracking number
- 213 inbound date
- RTS initiated (233) date
- Actual departure (234) date
- Upstream confirmed (230) date
- Upstream recipient info
- Operator name

---

## 6.7 Self-Assessment

**Q1: Do RTS parcels need "Do Not Sort" labels? Why?**

::: details Answer
No. RTS re-enters return network for upstream sorting. Labels may interfere. Non-RTS inbound must be labeled.
:::

**Q2: When should 234 be applied?**

::: details Answer
Only after parcel physically leaves the delivery station (handoff to carrier or upstream pickup). Early 234 is serious violation.
:::

**Q3: Why does RTS priority exceed second delivery?**

::: details Answer
① RTS has firm deadlines — delay breaches upstream contract; ② timely RTS reduces warehouse backlog; ③ some RTS involves refunds — faster return speeds cash recovery.
:::

---

> **Next:** [Chapter 7 · Second Delivery →](/en/chapter-7)
