# Chapter 7 · Second Delivery

> **Learning Goal:** Master second delivery scenarios and system operations, understand new tracking number logic, and make correct RTS vs. second delivery decisions.

---

## 7.1 Definition of Second Delivery

**Second Delivery** is an additional delivery opportunity after a parcel has entered 213 storage, when conditions are met (customer contact, address correction, etc.).

Second delivery is the **last delivery chance** after regular delivery failure — arrange only when conditions are fully sufficient.

---

## 7.2 Second Delivery Scenarios

Eligible when:

| Scenario | Requirements |
|----------|--------------|
| Customer contacted CS with new delivery arrangement | Written CS record required |
| Delivery address corrected in system | Correction must remain in system |
| Customer confirmed new delivery window | Must align with route schedule |
| Original failure cause eliminated | Clear evidence of changed conditions |

**Not eligible:**

- Parcels with completed RTS
- Marked 207 (compensation complete)
- Second delivery fails again — **no third delivery attempt**

---

## 7.3 System Operations (Incident Management)

Second delivery must be initiated through **Incident Management** — **not** in the regular delivery system.

**Steps:**

```
Step 1: Enter Incident Management system
    ↓
Step 2: Select corresponding warehouse
    ↓
Step 3: Filter time range (parcels within last two months)
    ↓
Step 4: Find parcel, select Open Case
    ↓
Step 5: Fill second delivery application
    · Original tracking #
    · Second delivery reason
    · New address or arrangement notes
    · CS confirmation reference (if any)
    ↓
Step 6: System generates new tracking number
    ↓
Step 7: Status → 220 Second Delivery
    ↓
Step 8: Apply new label on parcel
         Log original # ↔ new # in inventory log
    ↓
Step 9: Re-enter delivery batch with new number
    ↓
Step 10: Execute standard delivery flow
    ↓
Success → 228 Second Delivered ✓
Fail again → 211 return → 213 permanent storage (no more delivery)
```

---

## 7.4 New Tracking Number Management

After Open Case, the system generates a **new tracking number** and treats the parcel as a brand-new inbound parcel.

**Business meaning:**

| Item | Description |
|------|-------------|
| Original tracking # | Original delivery history preserved |
| New number | Flow restarts from 200 |
| System tracking | Customer tracking and POD tied to new number |
| Failure count | If new number fails, 231/232 counted on new number — independent of original |

**Management requirements:**

- New label on physical parcel — match system record
- Log original ↔ new mapping for traceability

---

## 7.5 When Second Delivery Fails Again

If second delivery (220) fails again:

```
220 → 202 → delivery failure → 211 return → 213 permanent storage
```

**Key decision:** After second delivery failure, parcel is **permanently in 213** with no further delivery eligibility.

Supervisor must mark permanent storage in system; log notes "second delivery failed, permanent storage" — supervisor decides whether to start RTS.

---

## 7.6 RTS vs. Second Delivery Decision

When parcel is in 213, choose RTS or second delivery:

| Dimension | Favors RTS | Favors Second Delivery |
|-----------|------------|------------------------|
| Customer contact | Multiple attempts, no response | Customer actively contacted, clear intent |
| Address status | Invalid, cannot fix | Corrected, deliverable |
| Timing pressure | RTS deadline near | RTS deadline comfortable |
| Upstream instruction | Return order issued | Upstream agrees to second delivery |
| Parcel condition | Any | Intact, can continue flow |

::: tip Principle
When both paths are viable, **RTS takes priority**.
:::

---

## 7.7 Self-Assessment

**Q1: Which system must initiate second delivery? Where not to operate?**

::: details Answer
Must use Incident Management — select warehouse, find parcel within last two months, Open Case. Do not operate in regular delivery system.
:::

**Q2: What happens in the system after second delivery is opened?**

::: details Answer
System generates new tracking number, treats as new parcel. Original history preserved; new number flows from 200.
:::

**Q3: Can a third delivery be arranged after second delivery fails?**

::: details Answer
No. Permanent 213 storage — no further delivery. Supervisor marks permanent storage; may then decide RTS.
:::

---

> **Next:** [Chapter 8 · Quality Management →](/en/chapter-8)
