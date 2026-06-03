# Appendix C · Status Code Reference

> **Purpose:** Quick lookup when encountering unfamiliar status codes during work.

---

## C.1 Complete Status Code Table

| Code | English Name | Chinese Name | Phase | Meaning |
|------|--------------|--------------|-------|---------|
| **190** | Order Received | 订单录入 | Upstream | Upstream creates order |
| **199** | Gateway Transit | 分拣中心扫描 | Upstream | Arrives at major hub |
| **195** | Gateway Transit Out | 分拣中心转出 | Upstream→Handover | Departs hub to delivery station |
| **200** | Parcel Scanned | 仓库扫描 | Last-mile | Station scan confirms receipt |
| **202** | In Transit | 配送中 | Driver | Driver departed, en route |
| **203** | Delivered | 已送达 ✓ | Driver | Customer received — complete |
| **207** | Parcel Lost | 包裹丢失 | Upstream KA | Lost confirmed, compensated — no delivery |
| **211** | Return Office For Transit | 返回配送仓 | Last-mile | Returned, awaiting disposition |
| **213** | Send To Storage | 入库（待处置）| Last-mile | Exited delivery flow, inventory |
| **218** | Scanned Parcel Not Found | 断更件 | Last-mile | 4+ days no update — investigate |
| **219** | Found Wrong Route | 错区件 | Last-mile | Wrong station area — return |
| **220** | Second Delivery | 二次配送 | Last-mile | New number, re-enter delivery |
| **228** | Second Delivered | 二配送达 ✓ | Driver | Second delivery success — complete |
| **230** | RTS Completed | 退件完成 ✓ | Last-mile/Upstream | Returned to sender — complete |
| **231** | Failed Delivery Retry 1 | 第一次配送失败 | Driver | First attempt failed |
| **232** | Failed Delivery Retry 2 | 第二次配送失败 | Driver | Second attempt failed — limit reached |
| **233** | RTS Initiated | 发起退件 | Last-mile | RTS started — clock begins |
| **234** | RTS In Transit | 退件转运中 | Last-mile/Upstream | Physically left station in return |
| **235** | RTS Failed | 退件失败 | Last-mile/Upstream | RTS failed — follow up |
| **255** | Gateway To Gateway Transit | 跨口岸转运 | Upstream | Inter-hub transfer |
| **991** | Wrong Address Confirmed | 无效地址确认 | Last-mile (internal) | Invalid address after WR check; next scan → 213 |

---

## C.2 Quick Reference by Phase

### Upstream phase (not last-mile responsibility)

```
190 → 199 → 195
```

### Last-mile normal delivery

```
200 → 202 → 203 ✓
```

### Last-mile failure handling

```
202 → 231/232 → 211 → 213
```

### RTS return flow

```
213 → 233 → 234 → 230 ✓
```

### Second delivery flow

```
213 → 220 → 202 → 228 ✓
```

### Exception statuses

```
207  Lost (compensated)
218  Inactive (4+ days no tracking)
219  Wrong route (not this station)
991  Invalid address confirmed (internal)
```

---

## C.3 Three Final Outcome Statuses

| Status | Name | Meaning |
|--------|------|---------|
| **203** | Delivered | Successful delivery — complete |
| **228** | Second Delivered | Second delivery success — complete |
| **230** | RTS Completed | Return complete — complete |

---

## C.4 Statuses Requiring Special Attention

::: warning 211 — Awaiting decision, not a result
211 means parcel returned, awaiting disposition. **Not processed.** Next step must be decided within 24 hours.
:::

::: warning 213 — Buffer, not endpoint
213 means temporary storage awaiting follow-up. **Not final.** Every 213 parcel needs a clear disposition plan.
:::

::: danger 207 — Compensated, no delivery
207 is applied by upstream after compensation. Last-mile **must not** dispatch 207 parcels.
:::

---

> Back to [Home](/en/) · [Next: Appendix D · POD Standards →](/en/appendix-pod)
