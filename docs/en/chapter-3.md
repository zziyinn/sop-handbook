# Chapter 3 · Delivery Operations

> **Learning Goal:** Master monitoring duties during 202 delivery, the full conditions for a qualified 203 delivery and POD standards, and the standard return-to-warehouse process when delivery fails.

---

## 3.1 Chapter Overview

This chapter begins the moment the driver leaves with parcels and covers:

- Status 202: the warehouse's real-time monitoring responsibilities
- Status 203: definition and conditions for successful delivery
- POD: legal significance and quality standards for proof of delivery
- Correct handling when delivery fails

---

## 3.2 Status 202: In Transit

**Status Name:** 202 In Transit

**Trigger:** Driver completes outbound confirmation and departs with parcels

### Business Meaning of 202

From the moment a parcel enters 202:

- The parcel has left the warehouse's physical control
- The driver bears primary on-site responsibility for parcel safety
- The customer-visible tracking updates to "out for delivery"
- The warehouse shifts to monitoring mode

### Warehouse Real-Time Monitoring Duties

During 202, the warehouse supervisor should:

| Time Point | Monitoring Focus | Exception Threshold |
|------------|------------------|---------------------|
| 1–2 hours after departure | Driver confirms receipt of tasks, no abnormal feedback | Driver unreachable or unresponsive |
| 11:00 same day | Verify same-day delivery success rate | Below target |
| Throughout the day | POD upload status by route | A route with no POD updates for an extended period |
| Next morning return | Compare return count vs. outbound count | Count mismatch |

::: warning Monitoring ≠ Intervening
The warehouse's duty for 202 parcels is monitoring, not arbitrarily changing delivery routes. When issues are found, contact the driver through normal channels — do not bypass process to alter tasks.
:::

---

## 3.3 Status 203: Full Definition of Successful Delivery

**Status Name:** 203 Delivered

**A driver simply claiming "delivered" does not constitute a qualified 203.** For the system to recognize 203, all three conditions below must be met:

### Condition 1: Parcel Actually Delivered

The parcel must be physically delivered to one of:

- The recipient in person
- An authorized agent with written or verbal authorization
- A mutually agreed safe drop location (doorstep, mailbox, front desk, locker, etc.)

### Condition 2: Qualified POD Uploaded

POD (Proof of Delivery) must meet all quality standards (see Chapter 8 and [Appendix D](/en/appendix-pod)).

### Condition 3: System Status Updated Promptly

The driver must update status to 203 and upload POD **immediately** after delivery via the app — not batch-upload after returning to the warehouse.

Consequence of delayed update: customer tracking still shows "in transit," which may trigger "parcel not delivered" complaints and unnecessary customer service load.

---

## 3.4 POD: Legal Standing of Proof of Delivery

**Business context:**

> A customer claims they did not receive the parcel and files a claim.
>
> - **With qualified POD** (clear photo, visible address number, reasonable location): the company can prove delivery was completed, reject the claim, and avoid compensation.
> - **Without qualified POD** (blurry photo, no address number, wrong angle): the company cannot prove delivery and typically must pay compensation.

**Every delivery, regardless of value, must have qualified POD uploaded. A 203 status without qualified POD is, legally and operationally, equivalent to an undocumented delivery.**

### Basic POD Requirements

| Requirement | Qualified Standard | Common Failures |
|-------------|-------------------|-----------------|
| Parcel clearly visible | Full parcel, label readable | Parcel obscured, only partial view |
| Address identifier visible | House/unit number clearly readable in frame | No address number, or angle makes it unreadable |
| Reasonable drop location | Doorstep, mailbox, front desk, etc. | Random placement on roadside, grass |
| Real-time photo | Taken at actual delivery | Reusing old photos |
| Timely upload | Upload immediately after delivery | Batch re-shoot and upload after return |

> Full POD standards: see [Chapter 8](/en/chapter-8) and [Appendix D: POD Quick Reference](/en/appendix-pod).

---

## 3.5 Driver Standards When Delivery Fails

Failed delivery is normal in operations. **Failure itself is not the problem — missing proper records and correct return-to-warehouse is.**

### Four Steps the Driver Must Complete

**Step 1: Select failure reason in the app (required, cannot be blank)**

| Failure Reason | When to Use |
|----------------|-------------|
| No One Home | No phone answer, no doorbell response, no authorized agent |
| Address Issue | Cannot locate address, or on-site address doesn't match label |
| Access Denied | Gated community or building access blocked |
| Refused | Customer explicitly refuses at door |
| Damaged | Parcel damage discovered during delivery |

**Step 2: Update status**

- First delivery failure → **231** (Failed Delivery Retry 1)
- Second delivery failure → **232** (Failed Delivery Retry 2)

> Note: Some system configurations may skip 232 and go directly to 211 on second failure. Follow actual system display; disposition logic remains the same.

**Step 3: Update 211 same evening to prevent inactivity**

After completing deliveries that day, the driver must update all undelivered parcels to **211 (Return Office For Transit)** **the same evening** — not wait until next morning's return.

::: warning Why must 211 be updated the same evening?
**Inactivity** means a parcel has no status change for over 72 hours. Parcels without same-evening 211 remain at 202 or 231/232 and easily trigger inactivity timing.

Inactivity is a core company KPI (Inactivity Rate-72H), directly affects warehouse performance scores, and requires manual tracking per parcel at high cost.
:::

**Step 4: Return to warehouse next morning before picking up today's parcels**

Physical parcels must be brought back the next morning, before picking up that day's delivery load, and placed in the designated return area. **Drivers who have not completed return cannot receive that day's delivery tasks.**

---

## 3.6 Warehouse Decision Flow After Receiving 211 Returns

> This decision tree is also in [Appendix B: Decision Trees](/en/appendix-decision).

```
Receive 211 return parcel
        ↓
Review failure reason record (must exist; blank records require accountability)
        ↓
    ┌───────────────────────────────────────┐
    │      Judge failure count and reason    │
    └──────────────┬────────────────────────┘
                   ↓
    ┌──────────────┼──────────────┬───────────────────┐
    ↓              ↓              ↓                   ↓
No one home    Address issue   Customer refused      Damaged
First failure  Any count        Any count             Any case
    ↓              ↓              ↓                   ↓
Reschedule     Address review   Start RTS directly    213 storage
next day       (see Ch.4.3)     (see Chapter 6)       Log exception
(→ 202)
    ↓
Failed twice?
    ↓
Yes → Mandatory 213
No → Reschedule 202
```

::: warning Critical timing requirement
All 211 returns must have disposition decided before the next day's delivery batch closes — no backlog over 24 hours.
:::

---

## 3.7 Self-Assessment

**Q1: What three conditions must be met for a qualified 203?**

::: details Answer
① Parcel actually delivered to a valid location; ② qualified POD uploaded; ③ system status updated immediately after delivery, not delayed.
:::

**Q2: Why is POD so important?**

::: details Answer
POD is the company's only direct evidence when a customer claims "parcel not received." Without qualified POD, the company may be unable to prove delivery and must pay compensation.
:::

**Q3: What four steps must the driver complete when delivery fails?**

::: details Answer
① Select failure reason in app (cannot be blank); ② update to 231 or 232; ③ return parcel to warehouse same day; ④ after return, update 211 and move parcel to designated area.
:::

---

> **Next:** [Chapter 4 · Problem Parcel Management →](/en/chapter-4)
