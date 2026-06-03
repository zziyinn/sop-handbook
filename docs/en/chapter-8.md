# Chapter 8 · Quality Management

> **Learning Goal:** Understand the four core last-mile KPIs and calculation logic, and master POD quality standards and the two-tier audit mechanism.

---

## 8.1 Four Core KPIs Overview

These four metrics are core measures of last-mile operational quality — track and record regularly.

| Metric | Current | Target |
|--------|---------|--------|
| On-time Rate | 92.40% | 96.00% |
| Inactivity Rate-72H | 0.46% | 0.40% |
| POD Non-compliant Rate | 9.61% | 8.73% |
| DNR — False Delivery Claims | 0.08% | 0.06% |

---

## 8.2 KPI 1: On-time Rate

**Definition:** Ratio of parcels delivered within the required time window.

**Calculation:**

- **Start event:** Parcel completes status 200 (warehouse scan)
- **End event:** Parcel reaches any of 203 / 211 / 213 / 230 / 207
- **Rule:** Parcels scanned to 200 before 13:00 same day must reach end status by 23:59 same day

**Extended timing rules:**

| Scenario | Extension |
|----------|-----------|
| New ZIP code (first month) | +24 hours |
| Remote ZIP code | +24 hours |

**When below target, analyze:**

- Remote ZIP list accuracy
- Planned shift to linehaul arrival time vs. fixed 13:00 start
- Station-specific cutoffs vs. unified 13:00 rule

---

## 8.3 KPI 2: Inactivity Rate-72H

**Definition:** Ratio of parcels in active flow with no status update for over 72 hours.

**Scope:** Parcels in any of these statuses with no update for 72+ hours:

`200` · `202` · `211` · `231` · `232`

**Common causes:**

- Driver holds parcel without same-evening 211
- Warehouse delays disposition on 211 returns
- System status update delay

::: tip
Future versions may extend to full-flow inactivity: any open-status parcel with 72+ hours no update counts.
:::

---

## 8.4 KPI 3: POD Non-compliant Rate

**Definition:** Share of non-compliant POD cases within QC sample scope.

$$\text{POD Non-compliant Rate} = \frac{\text{Non-compliant POD cases}}{\text{QC sample total}} \times 100\%$$

---

### 8.4.1 POD Definition and Legal Standing

**POD (Proof of Delivery)** is delivery proof uploaded via company app after delivery, typically including:

- Parcel photo
- Drop location photo (doorstep, mailbox, front desk, etc.)
- Recipient signature (required for some delivery types)
- System-recorded GPS and timestamp

**When a customer claims "did not receive," POD is the company's only direct evidence of completed delivery.**

| POD Status | Legal Outcome |
|------------|---------------|
| Qualified POD | Company can reject false claims with POD — no compensation |
| Non-compliant POD | Company may be unable to prove delivery — may pay |
| No POD | Company can hardly defend — very high compensation risk |

---

### 8.4.2 Five Standards for Qualified POD

> Quick reference: [Appendix D](/en/appendix-pod).

| Standard | Requirement | Common Failures |
|----------|-------------|-----------------|
| ① Parcel clearly visible | Full parcel, readable label, unobstructed | Hand/shadow blocking; partial view only |
| ② Address identifier visible | House/unit number clearly readable | Wrong angle; no address number in frame |
| ③ Reasonable drop location | Doorstep, mailbox, front desk, etc. | Roadside, grass, parking lot |
| ④ Real-time photo | Taken at actual delivery | Reusing old photos |
| ⑤ Timely upload | Upload immediately — not after return | Batch re-shoot after return |

**When signature required:** recipient or authorized agent handwritten signature, clear and complete, in app — no photo of paper signature.

---

### 8.4.3 POD Quality Check: Two-Tier Mechanism

#### Tier 1: OA self-audit

Daily sample 100 parcels with 203 status from that day's dispatch batch; verify:

- [ ] Photo clear (not blurry)
- [ ] Address number identifiable in frame
- [ ] Full parcel visible
- [ ] Safe, reasonable drop location
- [ ] Real-time photo from this delivery

**Report non-compliant POD daily to corresponding DSP for driver training.**

#### Tier 2: QC audit and follow-up

QC periodically samples same-day 203 parcels.

```
QC finds non-compliant POD
      ↓
Record tracking # · driver ID · failure reason
      ↓
Notify warehouse supervisor
      ↓
Supervisor meets responsible driver
      ↓
Targeted training on failure reason
      ↓
Continue tracking that driver's POD quality
      ↓
If still non-compliant → escalate
```

---

## 8.5 KPI 4: DNR — False Delivery Claims

**DNR (Did Not Receive):** Customer claims non-receipt while system shows 203 delivered.

$$\text{DNR Rate} = \frac{\text{Verified valid DNR complaints this month}}{\text{Total customers with DNR complaints this month}} \times 100\%$$

**Notes:**

- Numerator: complaints verified valid (false positives excluded)
- Denominator: all customers who filed DNR (including those verified as actually delivered)

::: warning DNR and POD relationship
High DNR rate = low POD quality. Poor driver POD photos are a direct cause of inability to prove delivery and accepting complaints.
:::

---

## 8.6 Self-Assessment

**Q1: POD shows full parcel but no address number — qualified?**

::: details Answer
No. All five standards must be met; missing identifiable address number weakens dispute evidence.
:::

**Q2: Can driver re-shoot POD after return and upload?**

::: details Answer
No. POD must be real-time at delivery. Post-return upload cannot prove timing/GPS for that delivery — violation.
:::

**Q3: QC finds non-compliant POD — first step?**

::: details Answer
Record tracking #, driver ID, and failure reason; then notify warehouse supervisor.
:::

---

> **Next:** [Chapter 9 · Case Studies →](/en/chapter-9)
