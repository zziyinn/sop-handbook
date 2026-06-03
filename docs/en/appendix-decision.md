# Appendix B · Decision Trees

> **Purpose:** Quick reference for correct disposition when handling returns or exceptions.

---

## B.1 211 Return Disposition Decision Tree

```
Receive 211 return parcel
        ↓
Confirm failure reason record exists
(if blank → contact driver to complete, report supervisor)
        ↓
Confirm delivery failure count
        ↓
   ┌────────────────────────────┐
   │      How many failures?     │
   └────────┬───────────────────┘
            ↓
   ┌────────┴────────┐
   ↓                 ↓
  Once              Twice
   ↓                 ↓
Review reason      Mandatory 213
   ↓              No further regular delivery
   ┌──────┬──────────────┬──────────────┐
   ↓      ↓              ↓              ↓
No one  Address        Refused        Damaged
 home   issue
   ↓      ↓              ↓              ↓
Reschedule Address      Start RTS      Direct 213
next day review         directly       Log exception
(→202)   process
```

---

## B.2 Post-213 Disposition Decision Tree

```
Parcel enters 213 storage
        ↓
Assess second delivery eligibility
        ↓
   ┌────────────────────────────────┐
   │   Meets second delivery criteria? │
   │   · Customer contacted, clear intent│
   │   · Address corrected            │
   │   · Original failure cause gone  │
   └────────┬───────────────────────┘
            ↓
   ┌────────┴────────┐
   ↓                 ↓
  Yes                No
   ↓                 ↓
Also check RTS      Start RTS directly
deadline
   ↓
Is RTS deadline urgent?
   ↓
   ┌────┴────┐
   ↓          ↓
Urgent      Comfortable
   ↓          ↓
RTS first   May arrange second delivery
            but still assess RTS deadline
```

::: tip Principle
When both paths are viable, **RTS takes priority**.
:::

---

## B.3 RTS Process Decision Tree

```
Confirm parcel meets RTS conditions
        ↓
Verify current status is 213
        ↓
Initiate return in system
        ↓
Status → 233 RTS Initiated
(clock starts)
        ↓
Organize: verify count, confirm labels
Note: RTS parcels do not use "Do Not Sort"
        ↓
Place in RTS outbound zone
        ↓
Contact upstream for pickup/transfer
        ↓
Parcel physically leaves station
        ↓
Status → 234 RTS In Transit
(only after actual departure)
        ↓
Wait for upstream receipt confirmation
        ↓
Upstream confirms → 230 RTS Completed ✓
(do not close yourself)
        ↓
Complete final log entry
```

---

## B.4 Delivery Failure Reason Quick Reference

| Failure Reason | First Failure | Second Failure |
|----------------|---------------|----------------|
| No one home | Reschedule next day | Mandatory 213, assess 2nd delivery/RTS |
| Address issue | Address verification flow | Mandatory 213, usually RTS |
| Access denied | Contact customer, reschedule | Mandatory 213, assess 2nd delivery/RTS |
| Refused | Skip 231 sequence, direct 213→RTS | — |
| Damaged | Direct 213, log exception | — |

---

## B.5 Exception Parcel Quick Reference

| Exception | How to Identify | First Step | Final Destination |
|-----------|-----------------|------------|-------------------|
| Wrong route (219) | Not this station's area | Stop, mark 219 | Return Gateway |
| Wrong address (fixable) | Error but verifiable | WR batch fix | Normal delivery |
| Wrong address (not fixable) | Invalid address | WR batch 991 | 213 → RTS |
| Damaged | Package/goods damage | Stop, photograph | 213, compensation review |
| Inactive (218) | 4+ days no tracking | Check last scan | Found → resume; else → 207 |
| Lost (207) | Upstream compensated | Report supervisor | Closed — no delivery |

---

> Back to [Home](/en/) · [Next: Appendix C · Status Codes →](/en/appendix-status)
