# Chapter 5 · Storage Management (213)

> **Learning Goal:** Understand the business meaning of status 213, master inbound operation standards, categorization, and timing requirements, and know disposition pace for each inventory type.

---

## 5.1 Core Definition of 213

**Status Name:** 213 Send To Storage

213 is not the end of a parcel's journey — it is a **temporary buffer stage** exiting the delivery flow.

Every parcel entering 213 awaits a clear follow-up decision and must eventually reach one of two paths:

```
213 Storage
    ↓
┌───┴───┐
↓       ↓
RTS   Second Delivery
230 ✓  228 ✓
```

::: danger Important principle
213 is not "put it away and done." Every 213 parcel must complete follow-up disposition within required timeframes. Long-term undispatched 213 parcels indicate inventory management failure.
:::

---

## 5.2 Triggers for Entering 213

Transfer to 213 immediately when any condition below is met:

| Trigger | Description |
|---------|-------------|
| Two delivery failures (232 + 211 return) | Delivery limit reached — no further regular delivery |
| Parcel or goods damaged | Regardless of address — store and document |
| Address verification confirms invalid | Cannot be corrected — cannot continue delivery |
| Wrong address (after 991 processing) | After 991 mark, next scan goes directly to 213 |
| Customer explicitly refused | Enter 213 before starting RTS flow |
| Supervisor-ordered delivery pause | Must have written record with reason |

---

## 5.3 Inbound Operation Standards (Five Steps)

**Step 1: Confirm inbound reason**

Before storage, verify current status matches inbound reason. Reason must be selected in system — cannot be blank.

**Step 2: Exterior check and photo documentation**

- Check exterior for damage, leaks, or label detachment
- Any abnormality requires photos (min. 3: tracking # front + damage + goods condition)
- Log abnormalities in designated damage record sheet

**Step 3: System scan inbound, box and register by time order**

Scan barcode; only after system confirms 213 may physical placement occur.

Inbound parcels must be **boxed and numbered by inbound time** and registered in inventory log for quick location during second delivery or RTS.

**Step 4: Place by category in designated locations**

**No mixing categories:**

| Category | Label Requirement | Location |
|----------|-------------------|----------|
| Pending RTS | **No** "Do Not Sort" label | RTS pending zone |
| Pending second delivery | Must have "Do Not Sort" label | Second delivery pending zone |
| Damaged | "Do Not Sort" + exception mark | Damaged parcel zone |
| Over 30 days | Must have "Do Not Sort" label | Long-term hold zone |

**Step 5: Update inventory log**

Record per parcel: tracking #, inbound date, reason, category, operator name.

---

## 5.4 "Do Not Sort" Label Standards

Purpose: **prevent stored parcels from being mistakenly sent back to regular sorting.**

Rules:

- **Pending RTS: no label needed.** RTS parcels re-enter return network; labels may interfere with upstream sorting.
- **All other inbound: label required.** Including second delivery pending, damaged, address exception, overdue.

**Label placement: beside tracking number — do not cover tracking # or barcode.**

---

## 5.5 Disposition Timing by Category

| Parcel Type | Response SLA | Disposition Pace |
|-------------|--------------|------------------|
| **Pending second delivery** | **Within 24 hours:** close case or generate new label | Schedule per customer contact; max 30 days |
| **Pending RTS** | Per RTS timing (Chapter 6) | **Daily** return to sorting hub |
| **Damaged** | Investigation record within 7 business days | **Weekly** batch return overdue damaged to sorting hub |
| **Over 30 days hold** | Immediate disposition | **Weekly** batch return to sorting hub |

::: warning Timing notes
- Second delivery 24h response: after customer contact, complete system action (close case or new label) within 24 hours
- RTS daily clearance: confirm RTS same day or next day dispatch to sorting hub — no warehouse backlog
- Damaged and 30+ day: weekly batch with "Do Not Sort" labels, unified return
:::

---

## 5.6 Inventory Count Standards

**Recommended frequency:** weekly — sort 213 inventory by inbound date to identify overdue items.

**Count checklist:**

1. Verify each parcel's inbound date and current status
2. Confirm pending second delivery with customer contact but no disposition yet
3. Confirm overdue RTS not yet initiated
4. Batch-handle damaged and 30+ day holds
5. Report total inventory and counts by category

---

## 5.7 Self-Assessment

**Q1: What outcomes must 213 parcels eventually reach?**

::: details Answer
213 is not the end. Each stored parcel must reach 228 (second delivery success) or 230 (RTS complete).
:::

**Q2: Do RTS parcels need "Do Not Sort" labels? Why?**

::: details Answer
No. RTS parcels re-enter return logistics handled by upstream sorting. Labels may interfere. All other non-RTS inbound must be labeled.
:::

**Q3: Customer contacts for second delivery — response SLA?**

::: details Answer
Within 24 hours complete system action: close current case or generate new label.
:::

**Q4: What is RTS disposition pace?**

::: details Answer
Return to sorting hub daily — no warehouse backlog.
:::

---

> **Next:** [Chapter 6 · RTS Process →](/en/chapter-6)
