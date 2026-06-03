# Last Mile Warehouse Operations Handbook
# 末端仓运营培训手册（新人版）

**Version 1.0 | For Internal Training Use Only | 仅供内部培训使用**

---

---

# 前言 | Foreword

## 中文版

### 在你学任何操作之前，先读这一页。

很多新人入职第一天就开始背状态码：

> "195是Gateway Transit Out，200是Parcel Scanned，202是In Transit……"

结果背完了，还是不知道自己在做什么。

**这不是你的问题。这是培训方式的问题。**

这本手册不会让你背状态码。

这本手册要让你理解：

- 一个包裹为什么会到你手里？
- 你处理它的目的是什么？
- 你做完以后它会去哪里？
- 如果你做错了，会发生什么？

状态码只是工具。**业务逻辑才是核心。**

当你真正理解了业务逻辑，所有状态码的含义会自然浮现出来。

---

### 仓库运营的核心目标——一句话总结

> **仓库运营的本质不是打状态，而是通过正确的判断和操作，让每一个包裹最终到达三个终点之一：**
>
> - **203 — 成功送达客户**
> - **228 — 二次配送送达**
> - **230 — 成功退回寄件方**

所有的日常操作——扫描、分配路线、处理失败件、入库、退件——都是为了把包裹推向这三个终点。

**如果一个包裹没有到达这三个终点，它就是一个未解决的问题。**

---

### 你是仓库医生

把自己理解成一位仓库医生。

每一个包裹都是一位病人。

- 大多数病人身体健康，正常走完流程（190 → 203），你只需要让他顺利通过。
- 少数病人出了问题——送不到、地址错了、包裹破损——你需要诊断原因，做出正确处理。
- 极少数病人情况严重，需要升级处理。

你的工作不是把病人推走，而是让每一个病人都有一个明确的结局。

---

## English Version

### Read This Page Before You Learn Any Procedure.

Many new employees spend their first day memorizing status codes:

> "195 is Gateway Transit Out, 200 is Parcel Scanned, 202 is In Transit…"

And after all that memorization, they still don't know what they're doing.

**That's not your fault. That's a training problem.**

This handbook will not ask you to memorize status codes.

This handbook will help you understand:

- Why does a parcel end up in your hands?
- What is the purpose of your action at each step?
- Where does the parcel go after you process it?
- What happens if you make a mistake?

Status codes are just tools. **Business logic is the foundation.**

When you truly understand the business logic, the meaning of every status code becomes obvious.

---

### The Core Goal of Warehouse Operations — In One Sentence

> **Warehouse operations are not about updating status codes. They are about making correct decisions so that every parcel reaches one of three final outcomes:**
>
> - **203 — Successfully delivered to the customer**
> - **228 — Successfully delivered on second attempt**
> - **230 — Successfully returned to sender**

Every daily task — scanning, route assignment, handling failed deliveries, storage management, RTS processing — exists to push parcels toward one of these three outcomes.

**If a parcel has not reached one of these three outcomes, it is an unresolved problem.**

---

### You Are a Warehouse Doctor

Think of yourself as a warehouse doctor.

Every parcel is a patient.

- Most patients are healthy. They move through the system normally (190 → 203). Your job is to make the journey smooth.
- Some patients have problems — undeliverable addresses, failed deliveries, damaged packaging. Your job is to diagnose the problem and make the right decision.
- A few cases are serious and require escalation.

Your job is not to push parcels away. Your job is to make sure every parcel has a clear, documented outcome.

---

---

# 第一章 | Chapter 1
# 包裹的一生：从创建到终点
# The Parcel Life Cycle: From Creation to Final Outcome

---

## 1.1 为什么要先学生命周期？| Why Start with the Life Cycle?

### 中文版

在你进入具体操作细节之前，必须先建立一张"全局地图"。

想象你第一天开车上班，老板直接告诉你："红灯停，绿灯走，在X路口左转。"

你照做了，但你不知道为什么要在那个路口左转，也不知道如果错过了会发生什么。

仓库培训最常见的错误就是这样——只教操作步骤，不教背后的逻辑。

**这一章的目的：给你一张全局地图，让你知道每一步处于哪个位置，以及为什么重要。**

### English Version

Before you learn any specific procedure, you need to build a "big picture map."

Imagine it's your first day driving to work. Your manager just tells you: "Red light stop, green light go, turn left at X intersection."

You follow the instructions, but you don't know why you turn left at that intersection, or what happens if you miss it.

This is the most common mistake in warehouse training — teaching procedural steps without teaching the reasoning behind them.

**The purpose of this chapter: give you a complete map, so you know where every step fits and why it matters.**

---

## 1.2 物流网络的两个阶段 | Two Phases of the Logistics Network

### 中文版

一个包裹的旅程分为两个完全不同的阶段。理解这个分界线，是理解你工作职责的起点。

---

#### 阶段一：网络运输（190 → 195）

**这不是你的工作范围。**

在这个阶段，包裹由上游系统创建，通过大型分拣中心（Gateway）进行转运，最终到达配送仓。

```
190 Order Received
    上游系统录入订单
    ↓
199 Gateway Transit
    包裹抵达大型分拣中心（例如 EWR、JFK）
    ↓
195 Gateway Transit Out
    包裹从分拣中心转出，前往配送仓
    ↓
    包裹到达你所在的仓库
```

**关键点：**
- 195之前出现的所有问题，属于分拣仓的责任范围
- 195是你与上游的交接点
- 一旦包裹完成195状态，它正式进入末端配送环节

---

#### 阶段二：末端配送（200 → 最终结果）

**这是你的工作范围。**

从包裹到达你的仓库开始，所有的责任都在末端配送团队。

```
200 Parcel Scanned
    仓库完成扫描确认收货
    ↓
202 In Transit
    司机领取包裹，开始配送
    ↓
203 Delivered
    客户成功签收（理想终点）
```

**为什么这个分界线重要？**

因为客户的体验好不好，95%取决于末端配送这个阶段。

上游做得再好，如果最后一公里出了问题，客户只会记住这次失败的经历。

你的工作直接决定了客户对这家公司的印象。

---

### English Version

A parcel's journey consists of two completely different phases. Understanding the dividing line between these phases is the starting point for understanding your role.

---

#### Phase 1: Network Transportation (190 → 195)

**This is outside your scope of responsibility.**

In this phase, the parcel is created in the upstream system, sorted through large-scale gateway facilities (e.g., EWR, JFK), and finally routed to the delivery station.

```
190 Order Received
    Upstream system creates the order
    ↓
199 Gateway Transit
    Parcel arrives at a major sorting facility (e.g., EWR, JFK)
    ↓
195 Gateway Transit Out
    Parcel departs the sorting facility, heading to the delivery station
    ↓
    Parcel arrives at your warehouse
```

**Key point:**
- All problems occurring before status 195 fall under the gateway facility's responsibility
- Status 195 is your handover point with the upstream network
- Once a parcel has completed status 195, it officially enters the last-mile delivery phase

---

#### Phase 2: Last-Mile Delivery (200 → Final Outcome)

**This is your scope of responsibility.**

From the moment a parcel arrives at your warehouse, all responsibility belongs to the last-mile delivery team.

```
200 Parcel Scanned
    Warehouse confirms receipt by scanning
    ↓
202 In Transit
    Driver collects parcel and begins delivery
    ↓
203 Delivered
    Customer successfully receives parcel (ideal outcome)
```

**Why does this dividing line matter?**

Because 95% of the customer's experience depends on this last-mile phase.

No matter how well the upstream network performs, if the last mile fails, the customer only remembers the failed experience.

Your work directly shapes how customers perceive this company.

---

## 1.3 理想路径：一个包裹的完美旅程 | The Ideal Path: A Perfect Parcel Journey

### 中文版

先理解理想情况，才能理解为什么现实工作中的处理这么重要。

---

#### 理想路径全图

```
190 Order Received
    客户下单，上游系统录入
    ↓
199 Gateway Transit
    包裹进入大型分拣中心
    ↓
195 Gateway Transit Out
    包裹从分拣中心转出，前往配送仓
    ──────────────────────────────
    ← 以上为网络运输阶段（非你的责任范围）
    ← 以下为末端配送阶段（你的责任范围）
    ──────────────────────────────
    ↓
200 Parcel Scanned
    包裹到达配送仓，完成扫描
    ↓
202 In Transit
    司机领取包裹，开始配送
    ↓
203 Delivered ✓
    客户签收，流程结束
```

#### 这条路径代表什么？

这条路径代表一次**完美的配送**。

- 上游准时发货
- 仓库准确扫描
- 司机按时送达
- 客户顺利收件

**现实情况：** 在真实运营中，大约有**20%-30%的包裹无法一次完成配送**。

这意味着你每天处理的大量工作，都是在处理这20%-30%无法顺利送达的包裹。

**理解这一点，是理解你工作价值的关键。**

你的工作不只是帮助那70%-80%顺利送达的包裹走完流程。更重要的是，你需要让那20%-30%出问题的包裹，依然找到一个正确的结局。

---

### English Version

Understand the ideal scenario first, so you can appreciate why real-world operational decisions are so important.

---

#### The Complete Ideal Path

```
190 Order Received
    Customer places order, upstream system records it
    ↓
199 Gateway Transit
    Parcel enters large-scale sorting facility
    ↓
195 Gateway Transit Out
    Parcel departs sorting facility, heading to delivery station
    ──────────────────────────────────────────────────
    ← Everything above: Network Transportation Phase (Not your responsibility)
    ← Everything below: Last-Mile Delivery Phase (Your responsibility)
    ──────────────────────────────────────────────────
    ↓
200 Parcel Scanned
    Parcel arrives at delivery station, scanned for confirmation
    ↓
202 In Transit
    Driver collects parcel and begins delivery
    ↓
203 Delivered ✓
    Customer receives parcel, process complete
```

#### What Does This Path Represent?

This path represents a **perfect delivery**.

- Upstream ships on time
- Warehouse scans accurately
- Driver delivers on schedule
- Customer receives without issue

**The reality:** In actual operations, approximately **20%–30% of parcels cannot be delivered on the first attempt.**

This means a significant portion of your daily work involves handling parcels that did not complete the ideal path.

**Understanding this is the key to understanding the value of your work.**

Your job is not just to help the 70%–80% of smooth deliveries move through the system. More importantly, you need to ensure that the 20%–30% of problematic parcels still find a correct, documented outcome.

---

## 1.4 当包裹出问题时：失败后的分支路径 | When Things Go Wrong: Branch Paths After Failure

### 中文版

现实中，包裹会在多个节点出现问题。每个节点都有对应的处理逻辑。

**重要原则：每一次失败都必须有处理结果。不存在"暂时放在那里"的包裹。**

---

#### 配送失败后的核心流程

```
202 In Transit
    司机出发配送
    ↓
配送失败（原因见下文）
    ↓
211 Return Office For Transit
    司机带回仓库，等待下一步决定
    ↓
仓库进行判断 ──────────────────────────────────────
    ↓                                              ↓
可以继续配送                              需要入库处理
    ↓                                              ↓
重新排入下一批次                         213 Send To Storage
202 → 203（成功）                        入库，等待后续处理
202 → 231 → 211（第一次失败）
202 → 232 → 211（第二次失败）
    ↓
强制进入213
```

---

#### 配送失败的常见原因

| 原因类别 | 具体情况 | 对应处理 |
|----------|----------|----------|
| 客户原因 | 客户不在家 | 重新安排配送 |
| 地址问题 | 地址不完整或错误 | 地址核查流程 |
| 访问问题 | 无法进入公寓大楼 | 联系客户，重新安排 |
| 包裹问题 | 破损、泄漏 | 直接213入库 |
| 区域问题 | 属于其他仓库的包裹 | 219错区处理 |

---

#### 两次失败后的最终决定

**规则：最多配送两次。两次都失败后，包裹必须进入213入库状态。**

```
第一次配送失败 → 231 Retry 1
    ↓
211 返仓 → 重新安排配送
    ↓
第二次配送失败 → 232 Retry 2
    ↓
211 返仓 → 强制进入 213
    ↓
213 以后的两条路：
├── RTS（退回寄件人）← 优先处理
└── Second Delivery（二次配送）← 条件满足时
```

---

#### 213之后的两条路径（非常重要）

**路径一：RTS 退回寄件方**

```
213 → 233 RTS Initiated → 234 RTS In Transit → 230 RTS Completed ✓
```

适用情况：
- 客户拒收
- 地址无法修正
- 上游要求退件

时效要求：**RTS有时效，必须优先处理**

---

**路径二：Second Delivery 二次配送**

```
213 → 220 Second Delivery → 新单号生成 → 202 → 228 Second Delivered ✓
```

适用情况：
- 客户重新联系，要求再次配送
- 地址已修正
- 配送条件已具备

重要说明：二次配送会生成**新单号**，系统视为全新包裹处理。

---

**优先级规则：RTS > Second Delivery**

原因：RTS有时效要求，不及时处理会导致违规；Second Delivery相对灵活。

---

### English Version

In reality, parcels encounter problems at multiple points. Each problem point has a corresponding decision-making process.

**Critical principle: Every failure must result in a documented outcome. There is no such thing as a parcel that is "temporarily left aside."**

---

#### Core Workflow After Delivery Failure

```
202 In Transit
    Driver departs for delivery
    ↓
Delivery fails (see reasons below)
    ↓
211 Return Office For Transit
    Driver returns parcel to warehouse — awaiting next decision
    ↓
Warehouse makes decision ──────────────────────────────────────────
    ↓                                                ↓
Can continue delivery                      Requires storage
    ↓                                                ↓
Re-enter next dispatch batch           213 Send To Storage
202 → 203 (success)                    Stored, awaiting next action
202 → 231 → 211 (first failure)
202 → 232 → 211 (second failure)
    ↓
Forced into 213
```

---

#### Common Reasons for Delivery Failure

| Category | Specific Situation | Corresponding Action |
|----------|--------------------|----------------------|
| Customer-related | Customer not home | Reschedule delivery |
| Address issue | Incomplete or incorrect address | Address verification process |
| Access issue | Cannot enter apartment building | Contact customer, reschedule |
| Parcel condition | Damaged, leaking | Direct to 213 storage |
| Routing issue | Belongs to another warehouse | 219 Wrong Route process |

---

#### Final Decision After Two Failures

**Rule: Maximum two delivery attempts. After two failures, parcel must enter status 213.**

```
First failure → 231 Retry 1
    ↓
211 Returns to warehouse → Rescheduled for delivery
    ↓
Second failure → 232 Retry 2
    ↓
211 Returns to warehouse → Forced into 213
    ↓
Two paths from 213:
├── RTS (Return to Sender) ← Priority processing
└── Second Delivery ← When conditions are met
```

---

#### Two Paths After 213 (Critically Important)

**Path 1: RTS — Return to Sender**

```
213 → 233 RTS Initiated → 234 RTS In Transit → 230 RTS Completed ✓
```

Applicable when:
- Customer refuses delivery
- Address cannot be corrected
- Upstream requests return

Time requirement: **RTS is time-sensitive — must be processed with priority**

---

**Path 2: Second Delivery**

```
213 → 220 Second Delivery → New tracking number → 202 → 228 Second Delivered ✓
```

Applicable when:
- Customer contacts again to request re-delivery
- Address has been corrected
- Delivery conditions are now met

Important note: Second Delivery generates a **new tracking number** — the system treats it as a brand-new parcel.

---

**Priority Rule: RTS takes priority over Second Delivery**

Reason: RTS has time-sensitive requirements. Failure to process on time results in compliance violations. Second Delivery is relatively flexible.

---

## 1.5 完整生命周期总览图 | Complete Life Cycle Overview

### 中文版

下面是一张完整的包裹生命周期图。请花时间理解这张图的结构——它是你整个工作的核心框架。

```
══════════════════════════════════════════════════════════════════
                    网络运输阶段（非你的责任）
══════════════════════════════════════════════════════════════════

190 Order Received
        ↓
199 Gateway Transit
        ↓
195 Gateway Transit Out
        ↓
══════════════════════════════════════════════════════════════════
                    末端配送阶段（你的责任）
══════════════════════════════════════════════════════════════════

                    ┌─────────────────────┐
                    │   包裹到达配送仓      │
                    └──────────┬──────────┘
                               ↓
                    ┌─────────────────────┐
                    │  200 Parcel Scanned  │
                    │     仓库完成扫描      │
                    └──────────┬──────────┘
                               ↓
              ┌────────────────────────────────────┐
              │          异常件分流                  │
              │  ┌──────────────────────────────┐  │
              │  │ 219 错区件 → 退回Gateway       │  │
              │  │ Wrong Address → 991 → 213    │  │
              │  │ 破损件 → 直接213               │  │
              │  │ 207 已赔付丢失件 → 结案         │  │
              │  └──────────────────────────────┘  │
              └──────────────────┬─────────────────┘
                               ↓（正常件）
                    ┌─────────────────────┐
                    │    202 In Transit    │
                    │   司机开始配送        │
                    └──────────┬──────────┘
                               ↓
                    ┌──────────┴──────────┐
                    ↓                     ↓
           ┌──────────────┐      ┌──────────────────┐
           │ 203 Delivered │      │   配送失败         │
           │  成功送达 ✓   │      │                  │
           └──────────────┘      └────────┬─────────┘
                                          ↓
                                 ┌──────────────────┐
                                 │ 211 Return Office │
                                 │  For Transit      │
                                 │  司机带回仓库      │
                                 └────────┬─────────┘
                                          ↓
                           ┌──────────────────────────┐
                           │       仓库判断             │
                           └─────────┬────────────────┘
                                     ↓
                    ┌────────────────┴──────────────────┐
                    ↓                                   ↓
           可以重新配送                            需要入库
           （未超过2次）                                ↓
                    ↓                     ┌────────────────────┐
           重新进入202                    │ 213 Send To Storage │
                    ↓                    │      入库            │
           231（第一次失败）              └──────────┬─────────┘
           232（第二次失败）                         ↓
                    ↓               ┌────────────────┴──────────────────┐
           强制入库213               ↓                                   ↓
                              ┌───────────┐                    ┌──────────────────┐
                              │    RTS    │                    │ Second Delivery  │
                              │  退回寄件人│                    │    二次配送       │
                              └─────┬─────┘                    └────────┬─────────┘
                                    ↓                                   ↓
                              233 Initiated                      220 Second Delivery
                                    ↓                                   ↓
                              234 In Transit                    新单号生成（新包裹）
                                    ↓                                   ↓
                              230 Completed ✓                    202 → 228 ✓
                               退件完成                           二配送达
```

---

### English Version

Below is the complete parcel life cycle map. Take time to understand its structure — this is the core framework for all your daily work.

```
══════════════════════════════════════════════════════════════════
            NETWORK TRANSPORTATION PHASE (Not Your Responsibility)
══════════════════════════════════════════════════════════════════

190 Order Received
        ↓
199 Gateway Transit
        ↓
195 Gateway Transit Out
        ↓
══════════════════════════════════════════════════════════════════
            LAST-MILE DELIVERY PHASE (Your Responsibility)
══════════════════════════════════════════════════════════════════

                    ┌──────────────────────────┐
                    │  Parcel Arrives at Station │
                    └────────────┬─────────────┘
                                 ↓
                    ┌──────────────────────────┐
                    │    200 Parcel Scanned     │
                    │  Warehouse confirms receipt│
                    └────────────┬─────────────┘
                                 ↓
              ┌──────────────────────────────────────────┐
              │           Exception Routing               │
              │  ┌──────────────────────────────────┐   │
              │  │ 219 Wrong Route → Return to GW    │   │
              │  │ Wrong Address → 991 → 213         │   │
              │  │ Damaged → Direct to 213            │   │
              │  │ 207 Compensated Lost → Closed      │   │
              │  └──────────────────────────────────┘   │
              └──────────────────┬───────────────────────┘
                                 ↓ (Normal parcels)
                    ┌──────────────────────────┐
                    │      202 In Transit       │
                    │  Driver begins delivery   │
                    └────────────┬─────────────┘
                                 ↓
                    ┌────────────┴────────────┐
                    ↓                         ↓
           ┌───────────────┐        ┌──────────────────┐
           │ 203 Delivered  │        │  Delivery Failed  │
           │  Success ✓     │        │                  │
           └───────────────┘        └────────┬─────────┘
                                             ↓
                                   ┌─────────────────────┐
                                   │ 211 Return Office   │
                                   │ For Transit         │
                                   │ Driver returns to WH│
                                   └─────────┬───────────┘
                                             ↓
                              ┌──────────────────────────────┐
                              │      Warehouse Decision       │
                              └──────────────┬───────────────┘
                                             ↓
                         ┌───────────────────┴──────────────────────┐
                         ↓                                          ↓
               Can re-dispatch                             Requires storage
               (under 2 attempts)                                   ↓
                         ↓                            ┌─────────────────────┐
               Re-enter 202                           │ 213 Send To Storage │
                         ↓                            │  Warehouse storage  │
               231 (first failure)                    └──────────┬──────────┘
               232 (second failure)                              ↓
                         ↓               ┌───────────────────────┴──────────────────────┐
               Forced to 213             ↓                                              ↓
                                ┌─────────────┐                            ┌────────────────────┐
                                │     RTS     │                            │   Second Delivery  │
                                │ Return to   │                            │   Re-delivery      │
                                │   Sender    │                            └──────────┬─────────┘
                                └──────┬──────┘                                       ↓
                                       ↓                                     220 Second Delivery
                                233 Initiated                                         ↓
                                       ↓                                     New tracking number
                                234 In Transit                                        ↓
                                       ↓                                      202 → 228 ✓
                                230 Completed ✓                              Second Delivered
                                Return Complete
```

---

## 1.6 三个核心概念：在继续学习之前必须理解 | Three Core Concepts: Must Understand Before Continuing

### 中文版

#### 概念一：195是你的责任起点

195状态代表包裹正式移交给末端配送仓库。

**在195之前：** 所有问题由上游网络和分拣仓处理。你不负责。

**在195之后：** 所有问题由你的团队处理。你必须负责到底。

---

#### 概念二：211不是结果，是等待决策的状态

很多新人看到211（Return Office For Transit）就以为这个包裹完成了处理。

**这是最常见的误解。**

211的真正含义：

> 这个包裹已经回到仓库，但它还没有得到最终处理。它在等待有人做出决定。

**每一个处于211状态的包裹，都需要有人负责做出下一步决定。**

决定可以是：
- 重新安排配送
- 入库213
- 启动RTS
- 地址核查

211就像是仓库的"问题等候区"。没有人处理它，它就一直在那里积压。

---

#### 概念三：213不是终点，是等待处理区

类似地，213（Send To Storage）不是包裹旅程的终点。

213的真正含义：

> 这个包裹暂时退出配送流程，进入库存管理，等待进一步处理决定。

**每一个处于213的包裹，最终都需要走向三个终点之一：203、228、230。**

213是"缓冲区"，不是"垃圾桶"。

---

### English Version

#### Concept 1: Status 195 is Your Starting Point of Responsibility

Status 195 marks the official handover of a parcel to the last-mile delivery station.

**Before 195:** All problems are handled by the upstream network and gateway facilities. You are not responsible.

**After 195:** All problems are handled by your team. You are responsible until resolution.

---

#### Concept 2: Status 211 is Not an Outcome — It is a Waiting State

Many new employees see status 211 (Return Office For Transit) and assume the parcel has been processed.

**This is the most common misconception.**

The true meaning of 211:

> This parcel has returned to the warehouse, but it has not yet received a final resolution. It is waiting for someone to make a decision.

**Every parcel in status 211 requires someone to take responsibility for the next decision.**

That decision may be:
- Reschedule for delivery
- Enter 213 storage
- Initiate RTS
- Address verification

Think of 211 as the warehouse's "problem waiting room." If no one acts on it, it accumulates.

---

#### Concept 3: Status 213 is Not a Final Destination — It is a Holding Stage

Similarly, status 213 (Send To Storage) is not the end of a parcel's journey.

The true meaning of 213:

> This parcel has temporarily exited the delivery flow and entered inventory management, awaiting further processing decisions.

**Every parcel in status 213 must eventually reach one of the three final outcomes: 203, 228, or 230.**

213 is a "buffer zone," not a "trash bin."

---

## 1.7 本章小结与自测 | Chapter Summary and Self-Assessment

### 中文版

#### 本章核心要点

1. 仓库工作分为两个阶段：195之前（上游）和195之后（你的责任）
2. 包裹有三个最终结果：203（送达）、228（二配送达）、230（退件完成）
3. 所有中间状态（211、213等）都是为了把包裹推向这三个终点
4. 211是等待决策状态，不是结果
5. 213是等待处理区，不是终点

---

#### 自测问题（思考后再翻答案）

**问题1：** 一个包裹的状态显示为211，这意味着它已经处理完了吗？

> **答：** 不是。211只表示包裹已返回仓库，还在等待下一步决定。

**问题2：** 一个包裹两次配送都失败了，现在状态是232，接下来应该怎么办？

> **答：** 打211状态返仓，然后进入213入库。之后根据情况决定启动RTS或Second Delivery。

**问题3：** 仓库运营的最终目标是什么？

> **答：** 让每一个包裹到达三个终点之一：203（送达）、228（二配送达）或230（退件完成）。

**问题4：** 195状态代表什么？对你的工作有什么意义？

> **答：** 195是包裹从大型分拣中心转出、前往配送仓的状态。它是你的责任起点——195之后出现的所有问题，由末端配送团队负责处理。

---

### English Version

#### Chapter Key Takeaways

1. Warehouse work spans two phases: before 195 (upstream responsibility) and after 195 (your responsibility)
2. Parcels have three final outcomes: 203 (delivered), 228 (second delivery success), 230 (RTS complete)
3. All intermediate statuses (211, 213, etc.) exist to push parcels toward one of these three outcomes
4. 211 is a decision-pending state, not a final outcome
5. 213 is a holding stage, not a final destination

---

#### Self-Assessment Questions (Think before checking answers)

**Question 1:** A parcel shows status 211. Does this mean it has been fully processed?

> **Answer:** No. 211 only means the parcel has returned to the warehouse and is awaiting the next decision.

**Question 2:** A parcel has failed delivery twice and is now in status 232. What should happen next?

> **Answer:** Update to status 211 (return to warehouse), then move to 213 (storage). Then determine whether to initiate RTS or Second Delivery.

**Question 3:** What is the ultimate goal of warehouse operations?

> **Answer:** To ensure every parcel reaches one of three final outcomes: 203 (delivered), 228 (second delivery success), or 230 (RTS complete).

**Question 4:** What does status 195 represent? Why is it significant for your work?

> **Answer:** Status 195 means a parcel has departed the gateway sorting facility and is heading to the delivery station. It marks the start of your responsibility — all problems occurring after 195 are handled by the last-mile delivery team.

---

---

# 第二章 | Chapter 2
# 配送准备流程：从扫描到司机出发
# Delivery Preparation Process: From Scanning to Driver Dispatch

---

## 2.1 本章目的 | Purpose

### 中文版

配送准备阶段是整个配送流程的起点。

在这个阶段，一个刚到达仓库的包裹，将被：
- 确认身份（扫描）
- 分配任务（路线分配）
- 交给执行人（司机）

**这个阶段做好了，一天的配送效率就有了保障。做错了，后面的所有问题都会被放大。**

### English Version

The delivery preparation phase is the starting point of the entire delivery process.

During this phase, a parcel that has just arrived at the warehouse will be:
- Identified (scanning)
- Assigned a task (route assignment)
- Handed to an executor (driver)

**If this phase is done correctly, the day's delivery efficiency is secured. If it goes wrong, every downstream problem gets amplified.**

---

## 2.2 商业逻辑：为什么需要扫描？ | Business Logic: Why Is Scanning Necessary?

### 中文版

很多新人觉得扫描是一个"机械动作"——拿起扫描枪，对准条码，扫一下，就完了。

**但扫描的背后有重要的商业逻辑。**

扫描完成三件事：

**第一件：确认收货责任**

包裹在195状态下从分拣中心发出。你的仓库收到后，通过扫描（200状态）正式确认收货。

这意味着：从这一刻起，这个包裹的下一步结果由你的仓库负责。

如果你扫描了但没有妥善处理，责任在你的仓库。

**第二件：进入系统追踪**

扫描后，包裹进入系统，客户可以在线查看轨迹更新。

如果不扫描，客户看到的最后轨迹是"195转出分拣中心"。客户会认为包裹丢失，并发起投诉。

**第三件：触发路线分配**

扫描后，系统根据地址自动匹配路线，为司机分配任务。

没有扫描，就没有路线，司机无法领取包裹，包裹就会积压在仓库。

---

### English Version

Many new employees think of scanning as a "mechanical action" — pick up the scanner, aim at the barcode, scan, done.

**But scanning carries important business logic.**

Scanning accomplishes three things:

**First: Confirming Receipt Responsibility**

The parcel was dispatched from the gateway facility under status 195. When your warehouse receives it, the scan (status 200) formally confirms receipt.

This means: from this moment on, your warehouse is responsible for the parcel's next outcome.

If you scan but fail to handle it properly, the responsibility lies with your warehouse.

**Second: Entering System Tracking**

After scanning, the parcel is in the system and the customer can see the tracking update online.

Without scanning, the customer's last visible tracking event is "195 departed gateway facility." The customer may assume the parcel is lost and file a complaint.

**Third: Triggering Route Assignment**

After scanning, the system automatically matches the parcel's address to a delivery route and assigns it to a driver.

Without scanning, there's no route, the driver cannot pick up the parcel, and it accumulates in the warehouse.

---

## 2.3 状态200：扫描操作详解 | Status 200: Scanning Operation Details

### 中文版

**状态名称：** 200 Parcel Scanned（包裹被扫描）

**触发时机：** 包裹到达配送仓，仓库操作员完成扫描

---

#### 标准扫描操作流程

```
步骤1：包裹到达
    ↓ 从分拣中心运输车卸货
    ↓ 摆放在接收区

步骤2：核查包裹信息
    ↓ 核对运单号
    ↓ 核对目的地区域（是否属于本仓库配送范围）
    ↓ 检查包裹外观（是否破损）

步骤3：分类处理
    ↓ 正常件 → 继续扫描
    ↓ 破损件 → 直接213（见第二章异常件处理）
    ↓ 错区件 → 219，退回Gateway

步骤4：扫描入系统
    ↓ 使用扫描设备扫描条码
    ↓ 系统自动更新为200状态
    ↓ 系统自动匹配路线

步骤5：物理分拣
    ↓ 按路线放入对应格口
    ↓ 等待司机领取
```

---

#### 扫描前必须检查的三件事

| 检查项目 | 目的 | 如果跳过会发生什么 |
|----------|------|-------------------|
| 包裹是否属于本仓库配送区域 | 避免错误扫描进入错误路线 | 司机带去错误区域，包裹无法送达 |
| 包裹外观是否完整 | 识别破损件，避免继续流转 | 破损件进入配送流程，到客户手里引发投诉 |
| 运单号是否清晰可读 | 确保系统准确识别 | 扫描错误导致轨迹混乱，客户查不到包裹 |

---

### English Version

**Status Name:** 200 Parcel Scanned

**Trigger:** Parcel arrives at delivery station, warehouse operator completes scanning

---

#### Standard Scanning Operation Steps

```
Step 1: Parcel arrives
    ↓ Unloaded from transport vehicle
    ↓ Placed in receiving area

Step 2: Verify parcel information
    ↓ Check tracking number
    ↓ Confirm destination zone (does it belong to this warehouse's delivery area?)
    ↓ Inspect parcel exterior (any visible damage?)

Step 3: Sort and classify
    ↓ Normal parcel → proceed to scan
    ↓ Damaged parcel → direct to 213 (see Chapter 2 exception handling)
    ↓ Wrong route parcel → 219, return to gateway

Step 4: Scan into system
    ↓ Use scanning device on barcode
    ↓ System automatically updates to status 200
    ↓ System automatically matches delivery route

Step 5: Physical sorting
    ↓ Place in the corresponding route slot
    ↓ Await driver collection
```

---

#### Three Things to Check Before Scanning

| Check Item | Purpose | What Happens If Skipped |
|------------|---------|--------------------------|
| Does the parcel belong to this warehouse's delivery zone | Prevent incorrect route assignment | Driver takes to wrong area, delivery fails |
| Is the parcel's exterior intact | Identify damaged items before they enter delivery flow | Damaged parcel reaches customer, triggering complaint |
| Is the tracking number clearly readable | Ensure accurate system recognition | Scan error causes tracking confusion, customer cannot find parcel |

---

## 2.4 路线分配逻辑 | Route Assignment Logic

### 中文版

**为什么路线分配很重要？**

想象一下：仓库收到了500个包裹，你有10个司机。

如果把500个包裹随机分给10个司机，会发生什么？

- 司机A要跑整个城市的东边和西边，来回浪费大量时间
- 司机B的路线里有100个包裹，司机C只有20个，负载不均
- 有些区域没有司机覆盖，包裹无法配送

路线分配的核心目的：

> **在最短时间内，用最少的资源，把最多的包裹送到客户手中。**

---

#### 路线分配的商业逻辑

路线分配通常基于以下几个维度：

1. **地理区域划分**：按照邮政区（Zip Code）划分配送区域，每个司机负责一个或多个相邻区域
2. **包裹数量平衡**：确保每个司机的包裹数量在合理范围内
3. **时间窗口要求**：有时效要求的包裹（如限时配送）需要优先分配
4. **历史配送经验**：熟悉某区域的司机优先分配该区域

---

#### 195前的特殊情况：发货批次管理

在扫描之前，有一个重要步骤：**确认包裹是否属于当天的发货批次**。

如果一个包裹不属于当天的发货批次，它将不会被分配编号，不能进入当天的配送流程。

**这种包裹的处理方式：**
- 记录该包裹信息
- 纳入第二天的发货批次
- 与退件一起等待处理

**这是195到200之间最常见的操作错误之一——未核查发货批次就直接扫描，导致错误数据进入系统。**

---

### English Version

**Why Does Route Assignment Matter?**

Imagine: the warehouse receives 500 parcels and you have 10 drivers.

If 500 parcels are randomly distributed to 10 drivers, what happens?

- Driver A has to cover both the east and west sides of the city — massive time waste
- Driver B has 100 parcels on their route, Driver C only has 20 — unbalanced workload
- Some areas have no driver coverage — parcels can't be delivered

The core purpose of route assignment:

> **Deliver the maximum number of parcels in the shortest time using the fewest resources.**

---

#### Business Logic of Route Assignment

Route assignment is typically based on:

1. **Geographic zone division**: Divided by Zip Code; each driver covers one or more adjacent zones
2. **Parcel quantity balance**: Ensure each driver's parcel count is within a manageable range
3. **Time window requirements**: Time-sensitive deliveries get priority assignment
4. **Historical delivery experience**: Drivers familiar with a zone get priority for that zone

---

#### Special Case Before 195: Dispatch Batch Management

Before scanning, there is an important step: **confirm whether the parcel belongs to today's dispatch batch.**

If a parcel does not belong to today's dispatch batch, it will not receive an assigned number and cannot enter the day's delivery flow.

**How to handle these parcels:**
- Record the parcel information
- Add it to the next day's dispatch batch
- Hold with returns awaiting processing

**This is one of the most common operational errors between 195 and 200 — scanning without verifying the dispatch batch, causing incorrect data to enter the system.**

---

## 2.5 司机准备与配送批次管理 | Driver Preparation and Dispatch Batch Management

### 中文版

**配送批次是什么？**

每天，仓库会有一个或多个配送批次（Delivery Batch）。每个批次包含：
- 今天需要配送的所有包裹
- 已经完成路线分配
- 已经确认司机

**批次管理的目的：**
- 确保每个包裹都有对应的司机
- 确保司机知道自己当天的配送任务
- 确保仓库有完整的出库记录

---

#### 司机出发前的确认事项

在司机领取包裹、出发配送之前，仓库和司机都需要完成以下确认：

| 确认项目 | 负责方 | 目的 |
|----------|--------|------|
| 包裹数量与清单一致 | 仓库 + 司机 | 避免漏件或多件 |
| 扫描枪/APP正常工作 | 司机 | 确保能完成POD上传 |
| 路线已确认 | 司机 | 避免跑错区域 |
| 特殊件注意事项已交代 | 仓库主管 | 处理大件、易碎件等特殊情况 |

---

#### 妥投率的商业意义

**妥投率 = 当天203数量 ÷ 当天202数量**

这是衡量配送效率最核心的指标。

例如：
- 今天202状态（出库配送）：100票
- 今天11点前203状态（成功送达）：78票
- 妥投率 = 78%

为什么特别统计"当天11点前"？

因为大多数配送在上午完成。如果到11点还有大量包裹未送达，说明今天的配送效率存在问题，需要提前介入。

---

### English Version

**What Is a Dispatch Batch?**

Every day, the warehouse has one or more dispatch batches. Each batch contains:
- All parcels scheduled for delivery that day
- Route assignment completed
- Driver assignment confirmed

**Purpose of batch management:**
- Ensure every parcel has a designated driver
- Ensure drivers know their daily delivery tasks
- Ensure the warehouse has a complete outbound record

---

#### Pre-Departure Confirmation Checklist

Before drivers collect parcels and depart, both the warehouse and driver must confirm the following:

| Confirmation Item | Responsible Party | Purpose |
|-------------------|-------------------|---------|
| Parcel count matches manifest | Warehouse + Driver | Prevent missing or extra parcels |
| Scanner/app is functioning | Driver | Ensure POD upload is possible |
| Route is confirmed | Driver | Prevent wrong-zone deliveries |
| Special handling instructions communicated | Warehouse supervisor | Handle oversized, fragile items, etc. |

---

#### Business Significance of the Delivery Success Rate

**Delivery Success Rate = Number of 203 statuses ÷ Number of 202 statuses for the day**

This is the most critical metric for measuring delivery efficiency.

Example:
- Today's 202 status (dispatched): 100 parcels
- Today's 203 status (delivered) by 11:00 AM: 78 parcels
- Success Rate = 78%

Why specifically track "by 11:00 AM"?

Because most deliveries are completed in the morning. If a large volume of parcels remain undelivered by 11 AM, there may be efficiency problems that require early intervention.

---

## 2.6 常见错误与最佳实践 | Common Mistakes and Best Practices

### 中文版

#### 最常见的五个错误

**错误1：未检查发货批次就直接扫描**

后果：不属于今天批次的包裹进入系统，导致数据混乱，司机配送任务不准确。

预防：扫描前先确认包裹是否属于当天发货批次。

---

**错误2：未检查包裹外观就直接扫描**

后果：破损件进入配送流程，到达客户手中引发投诉，且后续追责困难。

预防：扫描前完成外观检查。破损件直接213，并拍照记录。

---

**错误3：扫描后将包裹放入错误的格口**

后果：司机领取到不属于自己路线的包裹，配送到错误区域，或者某路线漏件。

预防：扫描后立即确认格口标签，放入正确位置。

---

**错误4：批次关闭后仍有包裹未扫描**

后果：当天批次结束，这些包裹无法进入当天配送，积压至下一天，影响时效。

预防：批次关闭前完成所有到库包裹的扫描。如有特殊情况，报告主管处理。

---

**错误5：司机领件未核对数量**

后果：司机领取的包裹数量与清单不符，出现漏件或多件，到配送目的地才发现问题。

预防：司机领件时必须完成包裹数量核对，双方确认签字。

---

#### 最佳实践

✓ **先看后扫**：每个包裹扫描前先做目视检查

✓ **发现异常立即上报**：不确定如何处理的包裹，不要自行决定，立即报告主管

✓ **扫描与放置同步**：扫描完成后立即放入对应格口，不要先扫描一堆再统一归位

✓ **记录所有异常**：包括数量、时间、原因和处理方式

✓ **批次关闭前做总数核查**：确认扫描总数与到库总数一致

---

### English Version

#### Five Most Common Mistakes

**Mistake 1: Scanning without verifying dispatch batch**

Consequence: Parcels not belonging to today's batch enter the system, causing data confusion and inaccurate driver assignments.

Prevention: Always confirm the parcel belongs to today's dispatch batch before scanning.

---

**Mistake 2: Scanning without inspecting exterior condition**

Consequence: Damaged parcels enter the delivery flow, reach customers and trigger complaints, with difficult traceability afterward.

Prevention: Complete exterior inspection before scanning. Send damaged parcels directly to 213 and photograph for records.

---

**Mistake 3: Placing parcel in wrong slot after scanning**

Consequence: Driver picks up parcels outside their route, delivers to wrong area, or a route has missing parcels.

Prevention: After scanning, immediately confirm the slot label and place in the correct location.

---

**Mistake 4: Unscannable parcels remain after batch closes**

Consequence: Today's batch closes, these parcels cannot enter today's delivery, accumulate to the next day, impacting timeliness.

Prevention: Complete scanning of all received parcels before batch closes. If issues arise, report to supervisor.

---

**Mistake 5: Driver doesn't verify parcel count at pickup**

Consequence: Driver's parcel count doesn't match the manifest — missing or extra parcels discovered only at the delivery destination.

Prevention: Drivers must complete a parcel count verification at pickup; both parties confirm and sign off.

---

#### Best Practices

✓ **Inspect before scanning**: Visually check every parcel before scanning

✓ **Report anomalies immediately**: If you're unsure how to handle a parcel, don't decide alone — report to supervisor immediately

✓ **Scan and place simultaneously**: After scanning, immediately place in the corresponding slot — don't batch-scan then sort

✓ **Document all exceptions**: Including quantity, time, reason, and action taken

✓ **Conduct total count verification before batch closes**: Confirm scanned total matches received total

---

## 2.7 本章小结 | Chapter Summary

### 中文版

**本章核心要点：**

1. 扫描（200）不只是机械动作——它确认了收货责任、触发了系统追踪、启动了路线分配
2. 路线分配的目的是最高效地完成当天所有配送任务
3. 妥投率是衡量当天配送效率的核心指标
4. 发货批次管理确保每个包裹有对应的配送计划
5. 扫描前必须检查：批次归属、包裹外观、条码清晰度

**下一章预告：** 包裹离开仓库后，司机如何执行配送？成功送达需要满足什么条件？

### English Version

**Chapter Key Takeaways:**

1. Scanning (200) is not just a mechanical action — it confirms receipt responsibility, activates system tracking, and triggers route assignment
2. Route assignment exists to complete the day's deliveries as efficiently as possible
3. Delivery success rate is the core metric for measuring daily delivery efficiency
4. Dispatch batch management ensures every parcel has a corresponding delivery plan
5. Before scanning, always check: batch membership, parcel exterior condition, barcode readability

**Preview of next chapter:** After parcels leave the warehouse, how do drivers execute delivery? What conditions must be met for a successful delivery?

---

---

# 第三章 | Chapter 3
# 配送操作：从出发到签收
# Delivery Operations: From Dispatch to Receipt

---

## 3.1 本章目的 | Purpose

### 中文版

这一章从司机拿起包裹的那一刻开始，讲解整个配送执行过程。

你需要理解：
- 司机出发后，仓库的监控职责是什么？
- 什么算是"成功送达"？
- POD是什么？为什么它对整个业务如此重要？
- 配送失败时，正确的返仓流程是什么？

### English Version

This chapter begins from the moment a driver picks up a parcel and explains the entire delivery execution process.

You need to understand:
- After the driver departs, what are the warehouse's monitoring responsibilities?
- What qualifies as a "successful delivery"?
- What is POD? Why is it so critical to the business?
- When delivery fails, what is the correct return-to-warehouse process?

---

## 3.2 状态202：In Transit 配送中 | Status 202: In Transit

### 中文版

**状态名称：** 202 In Transit（配送中）

**触发时机：** 司机领取包裹，开始出发配送

**商业意义：**

202状态是整个配送流程的核心节点。

从这一刻起：
- 包裹离开了仓库的物理控制
- 仓库通过系统实时监控配送进度
- 客户可以看到"包裹正在配送中"的轨迹
- 司机承担包裹安全的主要责任

**监控职责：**

虽然包裹在司机手中，仓库的监控职责并没有结束。

仓库主管需要：
- 定期检查当天202批次的配送进度
- 在关键时间节点（如11点）核查妥投率
- 对于异常情况（迟迟未上传POD的路线）及时跟进司机
- 根据实时数据调整当天的配送资源

---

### English Version

**Status Name:** 202 In Transit

**Trigger:** Driver collects parcels and departs for delivery

**Business Significance:**

Status 202 is the central node of the entire delivery process.

From this moment:
- The parcel has left the warehouse's physical control
- The warehouse monitors delivery progress through the system in real time
- Customers can see "parcel is out for delivery" in tracking
- The driver bears primary responsibility for parcel safety

**Monitoring Responsibilities:**

Even though the parcel is with the driver, the warehouse's monitoring responsibilities don't end.

The warehouse supervisor needs to:
- Periodically check the day's 202 batch delivery progress
- Verify the delivery success rate at key time checkpoints (e.g., 11:00 AM)
- Follow up with drivers promptly for any anomalies (routes with no POD uploaded)
- Adjust daily delivery resources based on real-time data

---

## 3.3 状态203：成功送达的定义 | Status 203: Defining Successful Delivery

### 中文版

**状态名称：** 203 Delivered（已送达）

**这不只是司机说"送到了"就算数。**

一次配送被系统认定为203（Delivered），必须满足以下所有条件：

---

#### 合格的203需要满足

**条件1：包裹实际交付到位**

包裹必须实际交到以下位置之一：
- 收件人本人手中
- 收件人授权的代收人
- 指定的安全位置（门口、信箱、前台等）

**条件2：合格的POD（送达证明）**

POD（Proof of Delivery，送达证明）是整个配送业务最重要的证明文件。

合格POD必须包含：
- 清晰的包裹照片（可以看到完整包裹）
- 可识别的门牌号或地址标识
- 周围环境照片（能证明送达位置）
- 如需签名，收件人签名清晰可见

**条件3：系统状态及时更新**

司机必须在送达后立即通过APP更新状态为203，并上传POD照片。

不能到仓库之后再统一更新——这会导致客户信息延迟，可能引发不必要的投诉。

---

#### 为什么POD如此重要？

从业务角度理解POD的价值：

> 假设客户声称"我的包裹没有收到"，向公司索赔。
>
> 如果司机有合格的POD——清晰照片、门牌可见——公司可以用POD证明包裹已经送达，驳回索赔。
>
> 如果司机没有合格的POD，或者POD照片模糊看不到门牌，公司无法自证，可能需要赔付。

**POD是公司面对客户投诉时最重要的自我保护工具。**

每一次配送都必须有合格的POD。没有合格POD的203，等于没有证据的配送。

---

### English Version

**Status Name:** 203 Delivered

**This is not just the driver saying "it's delivered."**

For a delivery to be recognized by the system as 203 (Delivered), all of the following conditions must be met:

---

#### Requirements for a Valid 203

**Condition 1: Parcel is physically delivered**

The parcel must be physically delivered to one of the following:
- The recipient themselves
- A person authorized to receive on the recipient's behalf
- A designated safe location (doorstep, mailbox, front desk, etc.)

**Condition 2: Valid POD (Proof of Delivery)**

POD (Proof of Delivery) is the most important proof document in the entire delivery business.

A valid POD must include:
- Clear photo of the parcel (complete parcel visible)
- Identifiable door number or address marker
- Environmental photo (proving delivery location)
- If signature required, recipient's signature clearly visible

**Condition 3: System status updated promptly**

The driver must update the status to 203 and upload POD photos immediately after delivery through the app.

Not after returning to the warehouse for bulk update — this delays customer tracking information and may trigger unnecessary complaints.

---

#### Why Is POD So Critical?

Understanding the business value of POD:

> Suppose a customer claims "I never received my parcel" and requests compensation.
>
> If the driver has a valid POD — clear photo, door number visible — the company can use the POD to prove the parcel was delivered and reject the claim.
>
> If the driver has no valid POD, or the POD photo is blurry with no visible door number, the company cannot prove delivery and may need to pay compensation.

**POD is the company's most important self-protection tool when facing customer disputes.**

Every delivery must have a valid POD. A status 203 without a valid POD is a delivery without evidence.

---

## 3.4 配送失败的处理：211返仓流程 | Handling Delivery Failure: Status 211 Return Process

### 中文版

**配送失败是正常运营中必然出现的情况。**

关键不在于"避免失败"（这不可能100%做到），而在于：

**每一次失败都必须有正确的记录和处理流程。**

---

#### 配送失败的常见原因

| 失败类型 | 具体情况 | 处理方向 |
|----------|----------|----------|
| 无法联系收件人 | 电话无人接听，门铃无人应答 | 重新安排配送 |
| 地址问题 | 找不到地址，地址不存在 | 地址核查，可能RTS |
| 访问限制 | 无法进入封闭式社区/公寓 | 联系物业或客户 |
| 客户拒收 | 客户拒绝签收 | 直接进入RTS流程 |
| 天气/安全问题 | 极端天气，危险区域 | 重新安排 |
| 包裹异常 | 在路上发现破损 | 带回仓库，213入库记录 |

---

#### 司机必须完成的操作（配送失败时）

**第一步：记录失败原因**

在APP中选择失败原因（不能留空）。

失败原因记录非常重要，仓库据此判断后续处理方式。

**第二步：更新状态**

不论是第一次失败还是第二次失败：
- 第一次失败 → 打231状态
- 第二次失败 → 打232状态

**注意：** 有时第二次配送不到232直接跳转211——这取决于系统配置。无论如何，包裹都需要带回仓库。

**第三步：带回仓库**

所有未送达的包裹必须当天带回仓库，不得留在车上过夜（除非获得主管批准）。

**第四步：在仓库完成211操作**

到达仓库后，将包裹转211状态，正式记录返仓。

此时包裹进入"等待决策状态"，由仓库主管决定下一步。

---

#### 仓库收到211返仓包裹后的决策流程

```
收到211返仓包裹
        ↓
查看失败原因记录
        ↓
┌───────────────────────────────────────────────┐
│                失败原因判断                      │
└──────────────┬────────────────────────────────┘
               ↓
┌──────────────┼──────────────────────┐
↓              ↓                      ↓
客户不在        地址问题               其他原因
    ↓              ↓                      ↓
是否还有          地址可修正？           具体情况分析
配送机会？            ↓                      ↓
    ↓           是 → 修正后重新安排    参见第六章异常处理
是 → 重新排批次  否 → 进入RTS流程
    ↓
是否已失败2次？
    ↓
是 → 强制213
否 → 重新202
```

---

### English Version

**Delivery failure is an inevitable part of normal operations.**

The key is not to "avoid failures" (impossible to achieve 100%) — the key is:

**Every failure must have a correct record and processing procedure.**

---

#### Common Reasons for Delivery Failure

| Failure Type | Specific Situation | Action Direction |
|--------------|-------------------|------------------|
| Cannot contact recipient | Phone unanswered, doorbell unanswered | Reschedule delivery |
| Address problem | Cannot find address, address doesn't exist | Address verification, possible RTS |
| Access restriction | Cannot enter gated community/apartment | Contact property or customer |
| Customer refusal | Customer refuses to accept parcel | Initiate RTS directly |
| Weather/safety issue | Extreme weather, dangerous area | Reschedule |
| Parcel condition | Damage discovered during delivery | Return to warehouse, 213 with documentation |

---

#### Actions Drivers Must Complete (When Delivery Fails)

**Step 1: Record the failure reason**

Select the failure reason in the app (cannot be left blank).

Failure reason documentation is critical — the warehouse uses this to determine next steps.

**Step 2: Update status**

Regardless of whether it's the first or second failure:
- First failure → Update to status 231
- Second failure → Update to status 232

**Note:** Sometimes the second delivery jumps directly to 211 without going through 232 — this depends on system configuration. Either way, the parcel must be returned to the warehouse.

**Step 3: Return to warehouse**

All undelivered parcels must be returned to the warehouse the same day. They cannot remain in the vehicle overnight (unless supervisor-approved).

**Step 4: Complete status 211 at warehouse**

After arriving at the warehouse, update the parcel to status 211, formally recording the return.

The parcel is now in "awaiting decision" status, and the warehouse supervisor determines next steps.

---

#### Warehouse Decision Process After Receiving 211 Returns

```
Receive 211 return parcel
        ↓
Review failure reason record
        ↓
┌────────────────────────────────────────────────────┐
│              Analyze Failure Reason                 │
└─────────────────────┬──────────────────────────────┘
                      ↓
┌─────────────────────┼─────────────────────────────┐
↓                     ↓                             ↓
Customer not home   Address problem             Other reasons
      ↓                   ↓                         ↓
Any delivery        Can address be          Case-by-case analysis
opportunity left?   corrected?                      ↓
      ↓                   ↓               See Chapter 6: Exception Handling
Yes → Re-batch    Yes → Correct & reschedule
      ↓           No  → Initiate RTS
Already failed 2x?
      ↓
Yes → Forced to 213
No  → Re-enter 202
```

---

## 3.5 本章小结 | Chapter Summary

### 中文版

**本章核心要点：**

1. 202（In Transit）代表包裹已离仓，仓库的监控责任继续
2. 203（Delivered）需要满足三个条件：实际送达、合格POD、及时更新状态
3. POD是公司在客户纠纷中最重要的自我保护工具，每单必须有合格POD
4. 配送失败时，司机必须记录原因、更新状态、当天返仓、打211
5. 仓库收到211返仓件后，必须立即判断下一步：重新配送、入库213、启动RTS

### English Version

**Chapter Key Takeaways:**

1. Status 202 (In Transit) means the parcel has left the warehouse — the warehouse's monitoring responsibilities continue
2. Status 203 (Delivered) requires three conditions: physical delivery, valid POD, timely status update
3. POD is the company's most important self-protection tool in customer disputes — every delivery must have a valid POD
4. When delivery fails, drivers must: record the reason, update status, return to warehouse same day, update to 211
5. When warehouse receives 211 returns, must immediately determine next step: re-dispatch, enter 213, or initiate RTS

---

---

---

# 第四章 | Chapter 4
# 配送失败管理
# Failed Delivery Management

---

## 4.1 本章目的 | Purpose

### 中文版

配送失败是末端物流运营中不可避免的常态。本章系统阐述配送失败后的完整处理机制，包括失败状态的记录规范、返仓操作标准、复投决策逻辑及升级处理路径。

每一次配送失败必须得到明确的处理结论。任何停留在中间状态而未推进的包裹，均构成运营积压，直接影响当日及次日的配送效率与客户满意度。

### English Version

Delivery failure is an unavoidable aspect of last-mile logistics operations. This chapter systematically covers the complete handling process following a failed delivery, including failure status documentation standards, warehouse return procedures, re-dispatch decision logic, and escalation paths.

Every failed delivery must result in a definitive resolution. Any parcel left in an intermediate status without progression constitutes an operational backlog, directly impacting the delivery efficiency and customer satisfaction of both the current and subsequent day.

---

## 4.2 配送失败的状态体系 | Failure Status Framework

### 中文版

系统通过以下状态记录配送失败的次数与阶段：

| 状态码 | 名称 | 含义 | 触发条件 |
|--------|------|------|----------|
| 231 | Failed Delivery Retry 1 | 第一次配送失败 | 司机完成第一次配送尝试后确认无法送达 |
| 232 | Failed Delivery Retry 2 | 第二次配送失败 | 司机完成第二次配送尝试后确认无法送达 |
| 211 | Return Office For Transit | 返回配送仓 | 失败后司机带回仓库，正式登记返仓 |

**核心规则：** 单票包裹最多允许两次正式配送尝试。两次均失败后，包裹必须进入213入库状态，不得再次安排常规配送。

### English Version

The system records the stage and count of delivery failures through the following statuses:

| Status | Name | Meaning | Trigger |
|--------|------|---------|---------|
| 231 | Failed Delivery Retry 1 | First delivery attempt failed | Driver confirms undeliverable after first attempt |
| 232 | Failed Delivery Retry 2 | Second delivery attempt failed | Driver confirms undeliverable after second attempt |
| 211 | Return Office For Transit | Returned to delivery station | Driver returns parcel to warehouse and formally logs return |

**Core Rule:** Each parcel is allowed a maximum of two formal delivery attempts. After two failures, the parcel must enter status 213 (storage) and may not be scheduled for standard re-dispatch.

---

## 4.3 失败件处理的完整决策树 | Complete Decision Tree for Failed Deliveries

### 中文版

```
司机配送失败
      ↓
在系统中记录失败原因（必填）
      ↓
确认当前失败次数
      ↓
┌─────────────────────────┐
│      第几次失败？         │
└────────┬────────────────┘
         ↓
┌────────┴────────┐
↓                 ↓
第一次失败         第二次失败
打231状态          打232状态
         ↓                 ↓
      带回仓库，打211     带回仓库，打211
         ↓                 ↓
      仓库主管评估      强制进入213
         ↓
┌────────────────────────────────────────┐
│              失败原因评估               │
└──────────┬─────────────────────────────┘
           ↓
┌──────────┼──────────────┬──────────────────┐
↓          ↓              ↓                  ↓
客户不在   地址可疑        包裹异常           客户明确拒收
↓          ↓              ↓                  ↓
安排次日   进入地址        直接213            启动RTS
重新配送   核查流程        登记异常           流程
(→202)    (见第六章)      (见第五章)         (见第七章)
```

**特别说明：** 部分系统配置下，第二次配送失败后状态可能直接跳转211，不经过232。操作人员需以实际系统状态为准，但处理逻辑不变——两次失败即强制入库213。

### English Version

```
Driver fails delivery
      ↓
Record failure reason in system (mandatory)
      ↓
Confirm current failure count
      ↓
┌──────────────────────────────┐
│   Which failure attempt?     │
└──────────┬───────────────────┘
           ↓
┌──────────┴──────────┐
↓                     ↓
First failure         Second failure
Update to 231         Update to 232
↓                     ↓
Return to WH, → 211  Return to WH, → 211
↓                     ↓
Supervisor assessment  Forced to 213
↓
┌──────────────────────────────────────────────────┐
│                 Failure Reason Assessment         │
└──────────┬───────────────────────────────────────┘
           ↓
┌──────────┼──────────────┬──────────────────────┐
↓          ↓              ↓                      ↓
Not home   Suspect addr   Parcel condition       Customer refusal
↓          ↓              ↓                      ↓
Schedule   Address        Direct to 213          Initiate RTS
next-day   verification   log exception          (see Ch. 7)
(→202)    (see Ch. 6)    (see Ch. 5)
```

**Note:** In some system configurations, status may jump directly to 211 after a second failure without passing through 232. Operators should follow the actual system status, but the processing logic remains unchanged — two failures mandate entry to storage 213.

---

## 4.4 司机操作规范 | Driver Operating Standards

### 中文版

配送失败发生时，司机须严格按照以下规范操作，任何步骤的遗漏均视为操作违规：

**步骤一：在系统中选择失败原因**

失败原因是仓库判断后续处理方式的唯一依据，不得留空，不得填写"其他"作为唯一说明。常见失败原因分类如下：

| 失败原因 | 使用场景 |
|----------|----------|
| 客户不在 / No One Home | 电话无应答，门铃无回应，无授权代收人 |
| 地址问题 / Address Issue | 实地地址与单据不符，无法找到地址 |
| 访问限制 / Access Denied | 封闭社区、门禁楼栋无法进入 |
| 客户拒收 / Refused by Customer | 客户当面拒绝签收 |
| 包裹异常 / Parcel Damaged | 配送途中发现包裹破损 |

**步骤二：更新系统状态**

在填写失败原因后，立即更新状态为231（第一次）或232（第二次），不得延迟至返仓后统一更新。

**步骤三：当日返仓**

所有未送达包裹须于当日返回仓库。除非获得主管书面授权，任何包裹不得在车辆中留存过夜。

**步骤四：返仓后更新211状态**

到达仓库后，在主管监督下将包裹状态更新为211，并将包裹移交至指定区域，不得随意堆放。

### English Version

When a delivery failure occurs, drivers must strictly follow the procedures below. Any omission constitutes an operational violation:

**Step 1: Select failure reason in the system**

The failure reason is the sole basis for the warehouse to determine next steps. It must not be left blank or filled in only as "Other." Common categories:

| Failure Reason | When to Use |
|----------------|-------------|
| No One Home | No phone response, no doorbell response, no authorized recipient |
| Address Issue | On-site address does not match documentation, address cannot be located |
| Access Denied | Gated community, secured building cannot be accessed |
| Refused by Customer | Customer is present but refuses to accept parcel |
| Parcel Damaged | Damage discovered during delivery |

**Step 2: Update system status**

After recording the failure reason, immediately update status to 231 (first attempt) or 232 (second attempt). Delay until warehouse return is not permitted.

**Step 3: Return to warehouse same day**

All undelivered parcels must return to the warehouse on the same day. No parcel may remain in a vehicle overnight without written supervisor authorization.

**Step 4: Update status 211 upon return**

Upon arriving at the warehouse, update the parcel status to 211 under supervisor oversight, and transfer the parcel to the designated holding area. Unorganized placement is not acceptable.

---

## 4.5 仓库返仓件处理规范 | Warehouse Standards for Returned Parcels

### 中文版

所有以211状态返仓的包裹，须在次日配送批次关闭前完成处置判断，不得积压超过24小时。

**处置判断标准：**

| 条件 | 处置方向 |
|------|----------|
| 第一次失败，失败原因为客户不在 | 次日重新安排配送（→202） |
| 第一次失败，失败原因为地址问题 | 进入地址核查流程（见第六章） |
| 两次失败，无论原因 | 强制入库213 |
| 客户明确拒收 | 跳过再派，直接启动RTS |
| 包裹在途发现破损 | 入库213并记录异常，启动相关赔付调查 |

### English Version

All parcels returned under status 211 must have a disposition decision completed before the next day's dispatch batch closes. Accumulation beyond 24 hours is not permitted.

**Disposition criteria:**

| Condition | Action |
|-----------|--------|
| First failure, reason: no one home | Reschedule next-day delivery (→202) |
| First failure, reason: address issue | Enter address verification process (see Ch. 6) |
| Two failures, any reason | Mandatory entry to storage 213 |
| Customer actively refused | Skip re-dispatch, initiate RTS directly |
| Damage discovered in transit | Storage 213 with exception record, initiate compensation review |

---

## 4.6 升级处理场景 | Escalation Scenarios

### 中文版

以下情形须立即上报仓库主管，不得由操作员自行判断处置：

1. **司机返仓数量与出库数量不符**：存在包裹遗失风险，须立即核查。
2. **同一地址连续两次失败，失败原因均为"地址问题"**：地址可能存在系统性错误，须提交地址审核团队。
3. **客户在失败记录后联系客服投诉**：须协调客服部门与仓库联合处理，不得单方面重新安排配送。
4. **包裹在第二次失败后状态异常（未显示232或211）**：须联系系统支持团队核查状态数据。

### English Version

The following situations must be immediately escalated to the warehouse supervisor and may not be resolved by operators independently:

1. **Driver return count does not match dispatch count:** Risk of parcel loss — immediate investigation required.
2. **Same address fails twice in a row with reason "Address Issue":** May indicate a systemic address data error — submit to address review team.
3. **Customer contacts support to complain after a failure record:** Must be handled jointly by customer service and warehouse — unilateral re-dispatch is not permitted.
4. **Parcel status is abnormal after second failure (232 or 211 not showing):** Contact system support team to investigate status data.

---

---

# 第五章 | Chapter 5
# 库存管理：213入库操作规范
# Storage Management: Status 213 Operations

---

## 5.1 本章目的 | Purpose

### 中文版

213（Send To Storage）是仓库最重要的管理节点之一。本章明确213入库的触发条件、操作规范、库存分类标准及后续处置要求。

213状态不代表包裹处理完毕。每一票入库213的包裹，都必须有明确的后续处置计划，并在规定时限内执行。

### English Version

Status 213 (Send To Storage) is one of the most critical management nodes in warehouse operations. This chapter defines the triggering conditions for 213 storage, operating standards, inventory classification, and subsequent disposition requirements.

Status 213 does not mean a parcel has been fully resolved. Every parcel entered into 213 must have a defined subsequent disposition plan and must be executed within the required timeframe.

---

## 5.2 进入213的触发条件 | Triggers for Entry to Status 213

### 中文版

以下任一条件满足时，包裹须立即进入213状态：

| 触发条件 | 说明 |
|----------|------|
| 两次配送均失败（232+211返仓） | 已达配送上限，不得再次安排常规配送 |
| 包裹破损或货物受损 | 无论地址是否正确，均须入库并记录 |
| 地址核查确认无效地址 | 地址无法修正，无法继续配送 |
| 错误地址件（WR批次处理后） | 经991状态处理后，下次扫描直接进入213 |
| 客户明确拒收 | 启动RTS流程前，先行入库213 |
| 仓库主管决定暂停配送的特殊件 | 须有书面记录说明原因 |

### English Version

A parcel must immediately enter status 213 when any of the following conditions are met:

| Trigger Condition | Notes |
|-------------------|-------|
| Two delivery failures (232 + 211 return) | Maximum attempts reached; standard re-dispatch no longer permitted |
| Parcel damage or cargo loss | Must enter storage and be documented regardless of address correctness |
| Address verification confirms invalid address | Address cannot be corrected; delivery cannot proceed |
| Wrong address parcel (after WR batch processing) | After status 991, direct entry to 213 on next scan |
| Customer actively refused delivery | Enter 213 before initiating RTS process |
| Supervisor-designated hold (special cases) | Written documentation of reason required |

---

## 5.3 213入库操作规范 | 213 Storage Operating Procedure

### 中文版

**第一步：包裹状态确认**

入库前须确认包裹当前状态与入库原因记录一致。入库原因须在系统中选择，不得为空。

**第二步：外观检查与拍照记录**

- 检查包裹外观，记录是否存在破损、泄漏或标签脱落。
- 如发现异常，须拍照留档，照片须清晰显示运单号与损坏情况。

**第三步：系统扫描入库**

扫描条码，系统自动更新状态为213。确认系统显示更新成功后，方可进行物理放置。

**第四步：按分类放置至指定库位**

入库包裹须按以下分类放置至对应区域，严禁混放：

| 分类 | 标识 | 库位区域 |
|------|------|----------|
| 待RTS件 | 无需贴禁止分拣标签 | RTS待处理区 |
| 待二配件 | 粘贴"禁止分拣"标签 | 二配待处理区 |
| 破损件 | 粘贴"禁止分拣"标签 + 异常标记 | 破损件专区 |
| 超30天件 | 粘贴"禁止分拣"标签 | 长期滞留区 |

**第五步：更新库存台账**

入库操作完成后，须在库存台账中记录以下信息：
- 运单号
- 入库日期
- 入库原因
- 分类标识
- 负责操作员工姓名

### English Version

**Step 1: Confirm parcel status**

Before storage, verify that the parcel's current status matches the recorded storage reason. The storage reason must be selected in the system and cannot be blank.

**Step 2: Exterior inspection and photo documentation**

- Inspect parcel exterior and note any damage, leakage, or missing labels.
- If anomalies are found, photograph for record. Photos must clearly show the tracking number and damage condition.

**Step 3: Scan into system**

Scan the barcode; the system automatically updates to status 213. Confirm the system update is successful before physically placing the parcel.

**Step 4: Place in designated location by category**

Stored parcels must be placed in the corresponding zone by category. Mixed placement is prohibited:

| Category | Label Required | Storage Zone |
|----------|---------------|--------------|
| Pending RTS | No "Do Not Sort" label needed | RTS Pending Area |
| Pending Second Delivery | Affix "Do Not Sort" label | Second Delivery Pending Area |
| Damaged parcels | "Do Not Sort" label + anomaly tag | Damaged Parcel Zone |
| Over 30 days | "Do Not Sort" label | Long-Term Storage Area |

**Step 5: Update inventory ledger**

After completing storage, record the following in the inventory ledger:
- Tracking number
- Storage date
- Storage reason
- Category classification
- Name of responsible operator

---

## 5.4 库存标签规范 | Inventory Label Standards

### 中文版

**"禁止分拣"标签的使用逻辑：**

该标签的作用是防止已入库包裹被误送入常规分拣流程。以下两类包裹不需要或需要贴该标签：

- **RTS待处理件：不需要贴"禁止分拣"标签。** 因为RTS件需要在近期退回网络，贴标签可能影响上游分拣处理。
- **所有其他入库件：必须贴"禁止分拣"标签。** 包括待二配件、破损件、地址异常件、超时件等。

**标签须粘贴在运单号旁边，不得覆盖运单号和条码。**

### English Version

**Logic behind the "Do Not Sort" label:**

This label prevents stored parcels from being accidentally routed back into the standard sorting process. The following rules apply:

- **RTS pending parcels: No "Do Not Sort" label required.** RTS parcels will soon re-enter the return network; the label may interfere with upstream sorting handling.
- **All other stored parcels: "Do Not Sort" label is mandatory.** This includes second delivery pending, damaged, address-invalid, and long-term parcels.

**Labels must be affixed adjacent to the tracking number and must not cover the tracking number or barcode.**

---

## 5.5 库存时效管理 | Inventory Timeliness Management

### 中文版

213入库不是处理的终点，而是等待下一步决策的缓冲阶段。以下时效要求必须严格执行：

| 包裹类型 | 最长停留时限 | 超时处理方式 |
|----------|-------------|-------------|
| 待RTS件 | 按RTS时效要求执行（见第七章） | 立即升级处理 |
| 待二配件 | 结合客户联系情况灵活安排，原则上不超过30天 | 超时转RTS或升级处理 |
| 破损件 | 进入仓库后7个工作日内完成调查记录 | 超时须向主管报告 |
| 超30天长期滞留件 | 须集中处理，贴"禁止分拣"标签后统一退回 | 参照RTS流程处理 |

### English Version

Storage under status 213 is not the conclusion of processing — it is a buffer stage awaiting the next decision. The following timeliness requirements must be strictly observed:

| Parcel Type | Maximum Storage Duration | Action on Expiry |
|-------------|--------------------------|-----------------|
| Pending RTS | Per RTS timeliness requirements (see Ch. 7) | Immediate escalation |
| Pending Second Delivery | Flexible based on customer contact; not to exceed 30 days as a rule | Transfer to RTS or escalate |
| Damaged parcels | Investigation record completed within 7 business days of storage | Report to supervisor if overdue |
| Over 30 days long-term | Batch-processed and returned with "Do Not Sort" labels | Follow RTS process |

---

---

# 第六章 | Chapter 6
# 异常件管理
# Exception Management

---

## 6.1 本章目的 | Purpose

### 中文版

异常件是指在正常配送流程中，因包裹本身或信息存在问题而无法按标准路径处理的包裹。本章规定各类异常件的识别标准、操作规范、记录要求及升级路径。

异常件处理的核心原则：**发现即处理，不拖延，不积压，每一票异常件必须有明确的处置结论。**

### English Version

Exception parcels are those that cannot be processed through the standard delivery path due to problems with the parcel itself or its associated information. This chapter defines identification standards, operating procedures, documentation requirements, and escalation paths for each category of exception.

The core principle of exception handling: **Act upon discovery. No delays. No accumulation. Every exception parcel must have a definitive disposition.**

---

## 6.2 错区件 | Wrong Route — Status 219

### 中文版

**状态名称：** 219 Found Wrong Route（错区件）

**定义：** 仓库接收到不属于本仓库配送区域的包裹。该包裹应被分配至其他配送仓，因分拣失误流入本仓。

**识别方式：**
- 扫描后系统提示地址区域与本仓不符
- 包裹目的地邮政区（Zip Code）不在本仓配送范围内
- 人工核查发现

**操作流程：**

```
发现错区件
    ↓
系统中更新状态为219
    ↓
在异常件记录表中登记（运单号、发现时间、正确仓库）
    ↓
物理标记，集中放置至错区件待退区
    ↓
安排退回Gateway重新分拣
    ↓
确认出库，更新记录
```

**注意事项：**
- 错区件严禁进入本仓配送流程，一经发现立即处理。
- 每日错区件数量须统计上报，用于追踪上游分拣质量。
- 退回Gateway后，需等待对方确认接收。

### English Version

**Status Name:** 219 Found Wrong Route

**Definition:** The warehouse has received a parcel that does not belong to its delivery zone. The parcel should have been assigned to another delivery station and was misdirected due to a sorting error.

**Identification methods:**
- System prompts that the parcel's destination zone does not match this warehouse after scanning
- Parcel's destination Zip Code is outside this warehouse's delivery range
- Identified through manual review

**Operating Procedure:**

```
Wrong route parcel identified
    ↓
Update status to 219 in system
    ↓
Log in exception record (tracking number, discovery time, correct warehouse)
    ↓
Physically label and place in wrong-route holding area
    ↓
Arrange return to Gateway for re-sorting
    ↓
Confirm outbound, update records
```

**Key requirements:**
- Wrong route parcels must never enter this warehouse's delivery flow. Process immediately upon discovery.
- Daily wrong route count must be reported for upstream sorting quality monitoring.
- After return to Gateway, await confirmation of receipt.

---

## 6.3 错误地址件 | Wrong Address Processing

### 中文版

**定义：** 运单上的收件地址存在明确错误，导致包裹无法正常配送。

**识别时机：** 应在195画线操作完成之前、进行发货批次选择（Select Batch）时进行系统性核查。

**处理流程：**

```
在Select Batch中选择当天WR（Wrong Address）批次
    ↓
逐票核查地址准确性
    ↓
┌─────────────────────────┐
│     地址是否可修正？       │
└────────┬────────────────┘
         ↓
┌────────┴────────┐
↓                 ↓
可修正             无法修正
↓                 ↓
在系统中更新正确地址   标记为无效地址
进入正常配送流程     ↓
                 状态更新为991
                 ↓
                 后续扫描到该包裹
                 直接进入213入库
                 启动RTS流程
```

**操作要点：**
- 地址修正须有依据（客服提供的客户确认、地址数据库比对结果等），不得凭主观猜测修改。
- 所有地址修正操作须在系统中留有记录。
- 无法修正的地址件一旦打991，后续无需再次人工判断，系统扫描后直接转213。

### English Version

**Definition:** The recipient address on the waybill contains a clear error preventing normal delivery.

**Identification timing:** Should be systematically checked during Select Batch operations before the status 195 line-drawing process.

**Processing Procedure:**

```
Select WR (Wrong Address) batch in Select Batch function
    ↓
Verify address accuracy parcel by parcel
    ↓
┌──────────────────────────────┐
│    Can the address be        │
│       corrected?             │
└──────────┬───────────────────┘
           ↓
┌──────────┴──────────┐
↓                     ↓
Can be corrected      Cannot be corrected
↓                     ↓
Update correct         Mark as invalid address
address in system      ↓
Enter normal          Update status to 991
delivery flow          ↓
                      Next time parcel is scanned,
                      system routes directly to 213
                      Initiate RTS process
```

**Key requirements:**
- Address corrections must be evidence-based (customer confirmation from customer service, address database verification). Correction by assumption is prohibited.
- All address correction actions must leave a record in the system.
- Once a non-correctable address parcel is set to status 991, no further manual intervention is needed — the system automatically routes to 213 on next scan.

---

## 6.4 破损件 | Damaged Parcels

### 中文版

**定义：** 包裹外包装或内部货物存在物理损坏，包括但不限于：包装破裂、变形、液体泄漏、货物外露。

**处理原则：** 破损件无论地址是否正确，一律不进入配送流程，直接213入库并记录。

**操作流程：**

```
发现破损件（可能在入库扫描时、在途时或返仓时发现）
    ↓
停止该包裹的任何配送相关操作
    ↓
拍照记录（运单号正面 + 破损部位 + 货物状态）
    ↓
在系统中填写破损说明
    ↓
213入库，放置至破损件专区
    ↓
粘贴"禁止分拣"标签
    ↓
通知主管，由主管决定是否启动赔付调查
```

**记录要求：**

每票破损件须记录以下信息：
- 运单号
- 发现地点（入库时 / 在途 / 返仓时）
- 破损描述（外包装 / 货物 / 泄漏）
- 照片存档编号
- 处理人员姓名与时间

### English Version

**Definition:** The parcel's outer packaging or internal contents have sustained physical damage, including but not limited to: torn or deformed packaging, liquid leakage, or exposed cargo.

**Handling principle:** Damaged parcels must not enter the delivery flow regardless of address correctness. They must be directly stored under 213 with documentation.

**Operating Procedure:**

```
Damaged parcel identified (may occur during storage scan,
in-transit, or upon driver return)
    ↓
Immediately cease any delivery-related actions for this parcel
    ↓
Photograph (tracking number face + damage location + cargo condition)
    ↓
Enter damage description in system
    ↓
Store under 213, place in Damaged Parcel Zone
    ↓
Affix "Do Not Sort" label
    ↓
Notify supervisor — supervisor determines whether to initiate
compensation investigation
```

**Documentation requirements:**

Each damaged parcel must have the following recorded:
- Tracking number
- Discovery location (during intake scan / in transit / upon driver return)
- Damage description (packaging / cargo / leakage)
- Photo archive reference number
- Name and timestamp of responsible operator

---

## 6.5 断更件 | Tracking Stall — Status 218

### 中文版

**状态名称：** 218 Scanned Parcel Not Found（断更件）

**定义：** 包裹超过4个自然日无任何轨迹更新，系统标记为断更状态。

**触发逻辑：** 断更通常意味着包裹在某一环节未完成扫描或系统更新，导致轨迹中断。这不一定代表包裹丢失，但需要立即调查。

**处理流程：**

```
发现218断更件
    ↓
查询系统中该包裹的最后扫描节点
    ↓
联系最后扫描节点的负责仓库或司机
    ↓
┌──────────────────────────────────┐
│       调查结果如何？               │
└──────────┬───────────────────────┘
           ↓
┌──────────┴─────────────┐
↓                        ↓
包裹实物已找到            包裹实物无法找到
↓                        ↓
重新扫描入系统            上报主管
恢复正常流程              启动丢失调查（→207）
```

**调查时效要求：** 断更件调查须在发现后48小时内完成初步排查，72小时内提供处置结论。

### English Version

**Status Name:** 218 Scanned Parcel Not Found

**Definition:** A parcel has had no tracking updates for more than 4 calendar days and is flagged by the system as a tracking stall.

**Trigger logic:** A tracking stall typically indicates that a parcel failed to be scanned or updated at a certain stage, causing a break in the tracking chain. This does not necessarily indicate loss, but requires immediate investigation.

**Processing Procedure:**

```
218 tracking stall identified
    ↓
Query system for parcel's last scan node
    ↓
Contact responsible warehouse or driver at last scan location
    ↓
┌───────────────────────────────────────┐
│       What does the investigation     │
│          reveal?                      │
└────────────────┬──────────────────────┘
                 ↓
┌────────────────┴────────────────┐
↓                                 ↓
Physical parcel located           Physical parcel cannot be located
↓                                 ↓
Re-scan into system               Escalate to supervisor
Resume normal flow                Initiate loss investigation (→207)
```

**Investigation timeliness:** Preliminary investigation must be completed within 48 hours of discovery; disposition conclusion within 72 hours.

---

## 6.6 丢失件 | Lost Parcel — Status 207

### 中文版

**状态名称：** 207 Parcel Lost（包裹丢失）

**定义：** 经调查确认包裹实物无法找回，通常由客户账户（KA）标注并打入该状态，代表该票包裹已完成赔付处理。

**重要说明：** 207状态代表该票包裹的赔付流程已由上游完成，仓库层面无需再进行配送操作。如仓库扫描到已标记207的包裹实物，须立即上报，不得擅自配送或处置。

**操作规范：**

- 不得对207状态包裹安排任何配送。
- 若实物在仓库找到，立即上报主管，由主管联系相关部门确认处置方案。
- 仓库需配合提供该包裹的历史操作记录，用于事后追责与流程改善。

### English Version

**Status Name:** 207 Parcel Lost

**Definition:** Investigation confirms the physical parcel cannot be recovered. This status is typically applied by the key account (KA) team and indicates that compensation processing for this parcel has been completed.

**Important note:** Status 207 means the upstream compensation process has been completed. No delivery actions are required at the warehouse level. If a physical parcel marked as 207 is scanned at the warehouse, it must be immediately reported to a supervisor — unauthorized delivery or disposal is prohibited.

**Operating standards:**

- No delivery may be arranged for a parcel in status 207.
- If the physical parcel is found in the warehouse, immediately report to supervisor, who will contact the relevant department for disposition confirmation.
- The warehouse must cooperate in providing the full historical operation record of the parcel for post-incident accountability and process improvement.

---

---

# 第七章 | Chapter 7
# RTS退件流程
# Return to Sender (RTS) Process

---

## 7.1 本章目的 | Purpose

### 中文版

RTS（Return to Sender，退回寄件人）是包裹无法完成配送时的核心处置路径之一。本章详述RTS的适用条件、优先级原则、操作流程、标签规范及时效要求。

RTS流程具有明确的时效性。延误处理将直接影响与上游客户的合规承诺。

### English Version

RTS (Return to Sender) is one of the primary disposition paths when a parcel cannot be delivered. This chapter details RTS eligibility conditions, priority principles, operating procedures, label standards, and timeliness requirements.

The RTS process has defined timeliness requirements. Processing delays directly impact compliance commitments with upstream clients.

---

## 7.2 RTS适用条件 | RTS Eligibility Conditions

### 中文版

以下情形满足RTS处理条件：

| 情形 | 说明 |
|------|------|
| 两次配送均失败，无二配条件 | 无法与客户取得联系，地址无法修正 |
| 客户明确拒收 | 客户当面拒绝签收，有记录 |
| 地址经核查确认无效 | 地址不存在，无法投递 |
| 上游客户主动发起退件指令 | 系统收到退件指令，须执行 |
| 包裹超30天仍未处置（部分情形） | 依照公司政策，超期件集中退回 |

**不适用RTS的情形：**
- 包裹已成功送达（203状态）
- 包裹处于二次配送流程中（220状态）
- 包裹已被标记为207（赔付完成）

### English Version

The following situations qualify for RTS processing:

| Situation | Notes |
|-----------|-------|
| Two delivery failures, no conditions for second delivery | Cannot contact customer, address cannot be corrected |
| Customer actively refused delivery | Customer refused in person, with record |
| Address confirmed invalid by verification | Address does not exist, delivery impossible |
| Upstream client issues a return instruction | System receives return order, must be executed |
| Parcel unprocessed for over 30 days (certain cases) | Per company policy, aged parcels returned in batch |

**Situations where RTS does not apply:**
- Parcel has been successfully delivered (status 203)
- Parcel is in the second delivery process (status 220)
- Parcel has been marked as 207 (compensation completed)

---

## 7.3 RTS优先级原则 | RTS Priority Principle

### 中文版

**RTS的处理优先级高于二次配送（Second Delivery）。**

原因如下：

1. **时效合规要求：** RTS通常有明确的时效承诺，超时将构成对上游客户的违约，可能触发罚款或合同条款执行。
2. **仓库库存压力：** RTS件及时处理可降低仓库积压，释放库位资源。
3. **资金流转：** 部分RTS件涉及货款退还，退件越快，上游资金回流越快。

在每日包裹处置优先级排序中，RTS件须列为最高优先级。

### English Version

**RTS processing takes priority over Second Delivery.**

Reasons:

1. **Timeliness compliance:** RTS typically carries a defined service commitment. Delays constitute a breach of commitment to upstream clients and may trigger penalties or contract enforcement.
2. **Warehouse inventory pressure:** Timely RTS processing reduces warehouse accumulation and frees storage capacity.
3. **Financial flow:** Some RTS cases involve payment refunds; faster returns mean faster upstream financial recovery.

In the daily parcel disposition priority sequence, RTS parcels must be ranked highest.

---

## 7.4 RTS操作流程 | RTS Operating Procedure

### 中文版

```
包裹满足RTS条件，当前在213入库状态
      ↓
在系统中发起退件操作
      ↓
状态更新为 233 RTS Initiated（发起退件）
      ↓
整理退件包裹，核对数量与清单
      ↓
注意：RTS件无需粘贴"禁止分拣"标签
      ↓
按规定包装要求整理包裹
      ↓
集中放置至RTS出库区
      ↓
联系上游安排取件或转运
      ↓
状态更新为 234 RTS In Transit（退件转运中）
      ↓
等待上游确认接收
      ↓
状态更新为 230 RTS Completed（退件完成）✓
      ↓
在退件记录台账中完成最终确认登记
```

### English Version

```
Parcel meets RTS conditions, currently in status 213
      ↓
Initiate return process in system
      ↓
Status updates to 233 RTS Initiated
      ↓
Consolidate return parcels, verify count against manifest
      ↓
Note: RTS parcels do NOT require "Do Not Sort" labels
      ↓
Organize parcels per required packaging standards
      ↓
Place in designated RTS outbound area
      ↓
Contact upstream to arrange pickup or transfer
      ↓
Status updates to 234 RTS In Transit
      ↓
Await upstream confirmation of receipt
      ↓
Status updates to 230 RTS Completed ✓
      ↓
Complete final confirmation entry in return ledger
```

---

## 7.5 关键操作说明 | Key Operating Notes

### 中文版

**关于标签：**

RTS件不需要粘贴"禁止分拣"标签。原因在于：RTS件将重新进入物流网络，由上游分拣中心按原始规则处理。如果贴上"禁止分拣"标签，可能干扰上游的正常分拣作业。

所有其他非RTS入库件必须粘贴"禁止分拣"标签，以防止其意外再次进入配送流程。

**关于233、234、230状态的时序：**

三个状态须按顺序推进，不得跳步：
- 233：发起退件时打。代表仓库已确认启动退件流程。
- 234：包裹实际移交转运或上游取件时打。代表包裹已离开配送仓。
- 230：上游确认收到后打。代表整个退件流程正式完成。

**不得在包裹尚未实际离仓的情况下提前打234或230状态。**

### English Version

**Regarding labels:**

RTS parcels do not require "Do Not Sort" labels. The reason: RTS parcels will re-enter the logistics network and be processed by upstream sorting facilities under their original rules. Affixing a "Do Not Sort" label may interfere with upstream sorting operations.

All other non-RTS stored parcels must carry "Do Not Sort" labels to prevent them from accidentally re-entering the delivery flow.

**Regarding the sequence of statuses 233, 234, and 230:**

These three statuses must be progressed in order — no skipping:
- 233: Applied when the return is initiated. Confirms the warehouse has started the RTS process.
- 234: Applied when the parcel is physically transferred to transit or collected by upstream. Confirms the parcel has left the delivery station.
- 230: Applied after upstream confirms receipt. Confirms the entire return process is officially complete.

**Status 234 or 230 must not be applied before the parcel has physically left the warehouse.**

---

---

# 第八章 | Chapter 8
# 二次配送流程
# Second Delivery Process

---

## 8.1 本章目的 | Purpose

### 中文版

二次配送（Second Delivery）是在包裹已进入213入库状态后，因具备重新配送条件而安排的额外配送机会。本章说明二次配送的适用场景、系统操作规范、新单号管理及结果处置逻辑。

### English Version

Second Delivery is an additional delivery opportunity arranged after a parcel has entered status 213, when conditions for re-delivery have been established. This chapter covers applicable scenarios, system operation standards, new tracking number management, and outcome disposition logic.

---

## 8.2 二次配送的适用场景 | Applicable Scenarios for Second Delivery

### 中文版

以下情形满足二次配送条件：

| 场景 | 说明 |
|------|------|
| 客户联系客服，提供新地址或新的配送安排 | 需有客服记录为凭据 |
| 配送地址已由系统完成修正 | 修正记录须在系统留存 |
| 客户确认新的配送时间窗口 | 需协调与路线配送时间匹配 |
| 原失败原因已消除（如访问限制已解除） | 须有明确的条件变更依据 |

**不适用场景：**
- 已完成RTS流程的包裹
- 已标记207（赔付完成）的包裹
- 同一包裹二次配送再次失败后，不得再次安排二次配送

### English Version

The following situations qualify for Second Delivery:

| Scenario | Notes |
|----------|-------|
| Customer contacts support, provides new address or new delivery arrangement | Customer service record required as basis |
| Delivery address has been corrected in the system | Correction record must be retained in system |
| Customer confirms a new delivery time window | Must be coordinated with route delivery schedule |
| Original failure reason has been resolved (e.g., access restriction lifted) | Must have clear evidence of changed conditions |

**Situations where Second Delivery does not apply:**
- Parcel has completed the RTS process
- Parcel is marked as 207 (compensation completed)
- After a second delivery attempt fails, no further second delivery may be arranged

---

## 8.3 二次配送系统操作规范 | Second Delivery System Operating Procedure

### 中文版

二次配送需通过 **Incident Management（事件管理）** 系统发起，不得直接在常规配送系统中操作。

**操作步骤：**

```
第一步：进入Incident Management系统
    ↓
第二步：选择对应仓库（确认包裹所属仓库）
    ↓
第三步：筛选时间范围（最近两个月内的包裹）
    ↓
第四步：找到对应包裹，选择Open Case（开立案件）
    ↓
第五步：填写二次配送申请信息
    - 原始运单号
    - 二次配送原因
    - 新地址或新配送安排说明
    - 客服确认记录编号（如有）
    ↓
第六步：系统生成新的追踪单号
    ↓
第七步：状态更新为 220 Second Delivery
    ↓
第八步：按新单号将包裹重新录入配送批次
    ↓
第九步：按照标准配送流程执行
    202 → 203（成功）或 202 → 211（再次失败）
    ↓
若成功送达：状态更新为 228 Second Delivered ✓
若再次失败：包裹永久入库213，不再安排任何配送
```

### English Version

Second Delivery must be initiated through the **Incident Management** system and must not be processed directly in the standard delivery system.

**Operating Steps:**

```
Step 1: Access the Incident Management system
    ↓
Step 2: Select the corresponding warehouse
    ↓
Step 3: Filter by time range (within the last two months)
    ↓
Step 4: Locate the parcel and select Open Case
    ↓
Step 5: Fill in second delivery application information
    - Original tracking number
    - Reason for second delivery
    - New address or new delivery arrangement details
    - Customer service confirmation reference number (if applicable)
    ↓
Step 6: System generates a new tracking number
    ↓
Step 7: Status updates to 220 Second Delivery
    ↓
Step 8: Re-enter parcel into dispatch batch under new tracking number
    ↓
Step 9: Execute per standard delivery procedure
    202 → 203 (success) or 202 → 211 (failure again)
    ↓
If delivered successfully: Status updates to 228 Second Delivered ✓
If fails again: Parcel permanently stored under 213;
               no further delivery may be arranged
```

---

## 8.4 新单号管理说明 | New Tracking Number Management

### 中文版

二次配送完成Open Case后，系统将自动生成新的追踪单号。

**新单号的业务含义：**

系统将此包裹视为一票全新的入库包裹处理。这意味着：

- 原始运单号的配送历史保留不变
- 新单号从200状态重新开始流转
- 司机在APP中扫描和操作的是新单号
- POD照片和配送记录将与新单号关联

**管理要求：**

- 须将新单号粘贴或绑定到包裹上，确保物理包裹与新系统记录对应
- 在仓库台账中记录原始单号与新单号的对应关系
- 若新单号配送失败，按新单号的配送历史处理（首次失败→231，非原始运单号的231）

### English Version

After completing the Open Case for Second Delivery, the system automatically generates a new tracking number.

**Business meaning of the new tracking number:**

The system treats this parcel as a completely new intake. This means:

- The original tracking number's delivery history remains unchanged
- The new tracking number starts fresh from status 200
- Drivers scan and operate using the new tracking number in the app
- POD photos and delivery records are associated with the new tracking number

**Management requirements:**

- The new tracking number must be affixed to or associated with the physical parcel, ensuring alignment between the physical item and the new system record
- Record the mapping between original tracking number and new tracking number in the warehouse ledger
- If the new tracking number delivery fails, process based on the new tracking number's delivery history (first failure → 231 on the new number, not the original)

---

## 8.5 二次配送与RTS的决策对比 | Decision Comparison: Second Delivery vs. RTS

### 中文版

当包裹进入213后，运营人员须根据实际情况判断走RTS路径还是二次配送路径。以下框架供参考：

| 判断维度 | 支持RTS | 支持二次配送 |
|----------|---------|-------------|
| 客户联系情况 | 多次联系无应答 | 客户已主动联系，配送意愿明确 |
| 地址状态 | 地址无效，无法修正 | 地址已修正，可配送 |
| 时效压力 | RTS时效临近 | RTS时效宽裕 |
| 上游指令 | 上游已发出退件指令 | 上游同意二次配送 |
| 包裹状态 | 包裹完好，无额外风险 | 包裹完好，可继续流转 |

**原则重申：** 在两个路径均可行的情况下，RTS优先。

### English Version

When a parcel is in status 213, operations staff must determine whether to proceed with RTS or Second Delivery. The following framework is provided for reference:

| Decision Factor | Supports RTS | Supports Second Delivery |
|-----------------|-------------|--------------------------|
| Customer contact | Multiple contact attempts unanswered | Customer has proactively contacted, clear delivery intent |
| Address status | Invalid, cannot be corrected | Address corrected, deliverable |
| Timeliness pressure | RTS deadline approaching | RTS deadline not imminent |
| Upstream instruction | Upstream has issued return instruction | Upstream approves second delivery |
| Parcel condition | Intact, no additional risk | Intact, suitable for continued flow |

**Principle reaffirmed:** When both paths are viable, RTS takes priority.

---

---

# 第九章 | Chapter 9
# POD标准与质量管理
# POD Standards and Quality Control

---

## 9.1 本章目的 | Purpose

### 中文版

POD（Proof of Delivery，送达证明）是末端配送质量管理的核心凭证。本章明确POD的定义、质量标准、自查与抽查规范、司机培训机制及核心运营指标。

POD管理的最终目的不是审查司机，而是确保每一次配送操作都有足够证据支持，以保护公司在客户纠纷中的合法权益，同时保证客户体验的真实可靠。

### English Version

POD (Proof of Delivery) is the core evidentiary document in last-mile delivery quality management. This chapter defines POD, quality standards, self-audit and spot-check procedures, driver coaching mechanisms, and core operational metrics.

The ultimate purpose of POD management is not to audit drivers, but to ensure every delivery has sufficient evidence to protect the company's legal position in customer disputes, while ensuring that the customer experience is genuine and reliable.

---

## 9.2 POD定义与法律意义 | POD Definition and Legal Significance

### 中文版

POD是司机在完成配送后，通过公司指定APP上传的送达证明，通常由以下要素构成：

- 包裹实物照片
- 投递位置照片（门口、信箱、前台等）
- 收件人签名（部分配送类型要求）
- 系统自动记录的GPS坐标与时间戳

**POD的法律意义：**

当客户发起"未收到包裹"的索赔时，POD是公司举证已完成配送的唯一直接证据。

- 合格POD：可用于驳回虚假索赔，公司无需赔付。
- 不合格POD（模糊、无门牌、无法证明配送位置）：公司可能因无法举证而承担赔付责任。

每一张POD照片的质量，直接决定公司在该票货物上的法律风险敞口。

### English Version

POD is the delivery proof uploaded by drivers through the company-designated app after completing a delivery. It typically consists of:

- Photo of the physical parcel
- Photo of the delivery location (doorstep, mailbox, front desk, etc.)
- Recipient signature (required for certain delivery types)
- GPS coordinates and timestamp automatically recorded by the system

**Legal significance of POD:**

When a customer files a "package not received" claim, the POD is the company's only direct evidence to prove delivery was completed.

- Valid POD: Can be used to contest false claims; company is not liable for compensation.
- Invalid POD (blurry, no visible door number, cannot prove delivery location): The company may be liable for compensation due to inability to provide proof.

The quality of every POD photo directly determines the company's legal risk exposure on that shipment.

---

## 9.3 合格POD的标准 | Valid POD Standards

### 中文版

**合格POD须同时满足以下所有要求：**

| 要求项目 | 标准 | 常见不合格情形 |
|----------|------|--------------|
| 包裹清晰可见 | 照片中包裹完整、无遮挡，运单标签朝向清晰 | 包裹被手或阴影遮挡，仅拍到局部 |
| 地址标识可识别 | 门牌号、楼层号、单元号在照片中清晰可读 | 照片角度不对导致门牌无法识别，或未拍到门牌 |
| 投递位置合理 | 包裹置于安全、合理的位置（门口、信箱等），环境可辨认 | 随意放置在路边、草丛等不合理位置 |
| 照片真实不可伪造 | 照片应为实时拍摄，反映真实投递情况 | 使用旧照片冒充当次配送 |
| 及时上传 | 送达后立即上传，不得在返仓后补传 | 大批量返仓后统一补拍上传 |

**当客户要求签名时，额外要求：**

- 签名须为收件人本人或授权人手写签名
- 签名须清晰、完整，不得为潦草涂划
- 签名须在APP指定位置完成，不接受纸质转拍

### English Version

**A valid POD must satisfy all of the following requirements simultaneously:**

| Requirement | Standard | Common Violations |
|-------------|----------|-------------------|
| Parcel clearly visible | Parcel is complete and unobstructed in photo; waybill label facing and legible | Parcel obscured by hand or shadow; only partial parcel captured |
| Address marker identifiable | Door number, floor, unit number clearly readable in photo | Wrong angle makes door number unreadable; door number not in frame |
| Delivery location appropriate | Parcel placed in a safe, reasonable location (doorstep, mailbox, etc.) with identifiable surroundings | Placed on roadside, in grass, or other inappropriate location |
| Photo is genuine | Photo must be taken in real time, reflecting the actual delivery | Old photos used to substitute for current delivery |
| Uploaded promptly | Uploaded immediately after delivery; backdating upon warehouse return is prohibited | Batch upload upon return to warehouse |

**When customer signature is required, additional requirements:**

- Signature must be handwritten by the recipient or authorized person
- Signature must be clear and complete; illegible scrawling is not acceptable
- Signature must be completed in the designated location within the app; paper-to-photo transfers are not accepted

---

## 9.4 自查与QC抽查机制 | Self-Audit and QC Spot-Check Mechanism

### 中文版

POD质量管理分为两个层次：

**第一层：司机自查**

司机在上传POD前须自行核查以下项目：
- 照片是否清晰（非模糊）
- 门牌号是否在照片中可见
- 包裹是否完整呈现
- 上传位置是否正确

如发现照片不合格，须重新拍摄，不得将不合格照片上传。

**第二层：QC部门抽查**

QC部门定期对当日203状态的包裹进行POD抽查，抽查比例及频率由运营主管确定。

**抽查发现不合格POD的处理流程：**

```
QC发现不合格POD
      ↓
记录运单号、司机编号、不合格原因
      ↓
通知仓库主管
      ↓
仓库主管约谈责任司机
      ↓
进行专项培训（针对不合格原因）
      ↓
培训后跟踪该司机的POD质量
      ↓
若持续不合格，升级处理（按人事政策执行）
```

### English Version

POD quality management operates at two levels:

**Level 1: Driver self-audit**

Before uploading a POD, drivers must personally verify the following:
- Photo is clear (not blurry)
- Door number is visible in the photo
- Parcel is fully captured
- Upload is to the correct location

If a photo is found to be non-compliant, it must be retaken. Non-compliant photos must not be uploaded.

**Level 2: QC department spot-check**

The QC department conducts periodic spot-checks of PODs for parcels in status 203 on the current day. Spot-check rate and frequency are determined by the operations supervisor.

**Process for non-compliant PODs discovered by QC:**

```
QC identifies non-compliant POD
      ↓
Record tracking number, driver ID, non-compliance reason
      ↓
Notify warehouse supervisor
      ↓
Supervisor conducts meeting with responsible driver
      ↓
Targeted training delivered (addressing the specific non-compliance reason)
      ↓
Monitor driver's POD quality following training
      ↓
If non-compliance persists, escalate per HR policy
```

---

## 9.5 核心运营指标 | Core Operational KPIs

### 中文版

以下指标是衡量末端仓运营质量的核心数据，每日须跟踪并记录：

**指标一：妥投率（Delivery Success Rate）**

```
妥投率 = 当日203数量 ÷ 当日202数量 × 100%
```

说明：以当日11点为关键观测时间点。妥投率低于目标值须当日启动原因分析。

**指标二：POD合格率（POD Compliance Rate）**

```
POD合格率 = 合格POD数量 ÷ QC抽查总数量 × 100%
```

说明：合格率低于目标值，须启动司机培训计划。

**指标三：211当日清零率（Same-Day 211 Clearance Rate）**

```
清零率 = 当日完成处置的211包裹数 ÷ 当日211返仓总数 × 100%
```

说明：衡量仓库对返仓失败件的处置效率，目标为当日完成全部判断与分流。

**指标四：RTS按时完成率（On-Time RTS Completion Rate）**

```
按时率 = 在时效内完成的RTS数量 ÷ 当期RTS总数量 × 100%
```

说明：低于目标值须立即查明延误原因并上报。

### English Version

The following metrics are core data for measuring last-mile warehouse operational quality. They must be tracked and recorded daily:

**KPI 1: Delivery Success Rate**

```
Delivery Success Rate = Day's 203 count ÷ Day's 202 count × 100%
```

Note: 11:00 AM is the key observation checkpoint. If the rate is below target, initiate root cause analysis the same day.

**KPI 2: POD Compliance Rate**

```
POD Compliance Rate = Compliant POD count ÷ Total QC spot-check count × 100%
```

Note: If below target, initiate a driver training plan.

**KPI 3: Same-Day 211 Clearance Rate**

```
Clearance Rate = 211 parcels disposed of on same day ÷ Total 211 returns on same day × 100%
```

Note: Measures the warehouse's efficiency in handling returned failed parcels. Target is full same-day disposition and routing.

**KPI 4: On-Time RTS Completion Rate**

```
On-Time Rate = RTS completed within timeliness ÷ Total RTS in period × 100%
```

Note: If below target, immediately identify delay causes and report.

---

---

# 第十章 | Chapter 10
# 实操案例：真实包裹轨迹分析
# Real Operational Case Studies: Parcel Journey Analysis

---

## 说明 | Preface

### 中文版

本章通过15个真实运营场景，系统演示包裹在不同条件下的完整处理路径。每个案例均包含：状态时间线、关键决策节点、操作要点及经验总结。

建议新员工在完成前九章学习后，通过本章案例进行实操逻辑验证。

### English Version

This chapter presents 15 real-world operational scenarios demonstrating the complete processing path for parcels under different conditions. Each case includes: status timeline, key decision points, operating notes, and key lessons.

New employees are advised to complete Chapters 1–9 before using this chapter to verify their operational logic.

---

## 案例01 | Case 01
## 正常配送，一次送达
## Standard Delivery, Single Attempt Success

### 中文版

**场景描述：** 包裹从Gateway转入配送仓，经扫描分配至司机路线，当日一次配送成功。

**状态时间线：**

```
190 → 199 → 195 → 200 → 202 → 203 ✓
```

**关键操作节点：**

| 状态 | 操作 | 责任方 |
|------|------|--------|
| 200 | 仓库扫描确认收货，分配路线 | 仓库操作员 |
| 202 | 司机领件出发，系统更新 | 司机 |
| 203 | 送达后拍照上传合格POD | 司机 |

**经验总结：** 理想路径代表运营效率最高的状态。维持高妥投率的前提是200环节准确扫描与路线分配，以及202环节司机的规范操作。

### English Version

**Scenario:** Parcel transferred from Gateway to delivery station. After scanning and route assignment, delivered successfully on the first attempt.

**Status timeline:**

```
190 → 199 → 195 → 200 → 202 → 203 ✓
```

**Key decision points:**

| Status | Action | Responsible Party |
|--------|--------|-------------------|
| 200 | Warehouse scans, confirms receipt, assigns route | Warehouse operator |
| 202 | Driver collects and departs, system updated | Driver |
| 203 | Post-delivery photo taken, valid POD uploaded | Driver |

**Key lesson:** The ideal path represents peak operational efficiency. Maintaining a high delivery success rate depends on accurate scanning and route assignment at status 200, and standardized driver conduct at status 202.

---

## 案例02 | Case 02
## 第一次失败，第二次成功
## First Attempt Fails, Second Attempt Succeeds

### 中文版

**场景描述：** 司机第一次配送因客户不在而失败，次日重新安排后成功送达。

**状态时间线：**

```
202 → 231 → 211 → 202 → 203 ✓
```

**关键操作节点：**

| 状态 | 操作 | 要点 |
|------|------|------|
| 231 | 司机在APP中选择"客户不在"，更新231 | 原因必须选择，不得为空 |
| 211 | 司机返仓后打211，包裹移至返仓件区 | 当日返仓，不得留车 |
| 202 | 仓库主管评估后，次日安排重新配送 | 确认仍在第一次失败，有资格再派 |
| 203 | 次日送达，上传合格POD | 同标准要求 |

**经验总结：** 第一次失败不等于包裹无法送达。关键在于仓库主管准确评估失败原因，并及时将包裹重新纳入次日配送批次。任何超过24小时未处置的211包裹均为运营积压，须避免。

### English Version

**Scenario:** Driver's first delivery attempt fails due to no one home. Rescheduled for the next day and successfully delivered.

**Status timeline:**

```
202 → 231 → 211 → 202 → 203 ✓
```

**Key decision points:**

| Status | Action | Key Point |
|--------|--------|-----------|
| 231 | Driver selects "No One Home" in app, updates to 231 | Reason must be selected; blank is prohibited |
| 211 | Driver returns to warehouse and updates to 211; parcel moved to return area | Same-day return; vehicle storage prohibited |
| 202 | Supervisor assesses and schedules re-dispatch for next day | Confirm this is still within first failure; eligible for re-dispatch |
| 203 | Delivered next day; valid POD uploaded | Same standard requirements apply |

**Key lesson:** A first delivery failure does not mean the parcel is undeliverable. The critical factor is the supervisor's accurate assessment of the failure reason and timely reintegration into the next day's dispatch batch. Any 211 parcel left unprocessed for more than 24 hours constitutes an operational backlog and must be avoided.

---

## 案例03 | Case 03
## 两次失败，入库213
## Two Failures, Entry to Storage 213

### 中文版

**场景描述：** 包裹两次配送均失败（客户始终无法联系），进入213待处理。

**状态时间线：**

```
202 → 231 → 211 → 202 → 232 → 211 → 213
```

**关键操作节点：**

| 状态 | 操作 | 要点 |
|------|------|------|
| 231 | 第一次失败，记录原因，打231，当日返仓打211 | 标准失败返仓流程 |
| 202（第二次） | 仓库安排次日重新配送 | 须在系统中确认为第二次派送 |
| 232 | 第二次失败，打232，当日返仓打211 | 已达配送上限 |
| 213 | 仓库主管确认入库，扫描213，按破损/正常分类放置 | 粘贴"禁止分拣"标签 |

**后续决策：** 入库后，主管需评估是否有二次配送条件（客户是否有联系）。如无，启动RTS流程。

**经验总结：** 两次配送失败后，任何再次安排常规配送的行为均违反操作规范。必须经213入库后，通过正式的二次配送或RTS流程处理。

### English Version

**Scenario:** Two delivery attempts both fail (customer remains unreachable). Parcel enters 213 for pending disposition.

**Status timeline:**

```
202 → 231 → 211 → 202 → 232 → 211 → 213
```

**Key decision points:**

| Status | Action | Key Point |
|--------|--------|-----------|
| 231 | First failure: record reason, update 231, same-day return to 211 | Standard failure return procedure |
| 202 (second attempt) | Warehouse schedules next-day re-dispatch | Confirm in system this is the second attempt |
| 232 | Second failure: update 232, same-day return to 211 | Delivery limit reached |
| 213 | Supervisor confirms storage; scan to 213; categorize by condition | Affix "Do Not Sort" label |

**Subsequent decision:** After storage, supervisor must assess whether second delivery conditions exist (has the customer made contact?). If not, initiate RTS.

**Key lesson:** After two delivery failures, any arrangement of standard re-dispatch violates operating standards. The parcel must enter 213, then proceed through the formal Second Delivery or RTS process.

---

## 案例04 | Case 04
## 错区件处理
## Wrong Route Parcel — Status 219

### 中文版

**场景描述：** 仓库扫描时发现包裹目的地不属于本仓库配送区域。

**状态时间线：**

```
195（从其他Gateway转入）→ 发现错区 → 219 → 退回Gateway → 正确仓库重新处理
```

**关键操作节点：**

| 操作步骤 | 要点 |
|----------|------|
| 发现错区 | 扫描时系统提示或人工核查发现，立即停止后续操作 |
| 打219状态 | 记录运单号与正确仓库信息 |
| 登记错区件台账 | 日统计，用于上游质量追踪 |
| 物理标记并集中放置 | 放至错区件待退区，不得混入正常件 |
| 安排退回Gateway | 确认出库，等待Gateway确认接收 |

**经验总结：** 错区件的危害在于如果被误扫入本仓配送流程，将导致包裹被派往错误区域，造成司机无效运力消耗及客户收件延误。发现即处理是最低要求。

### English Version

**Scenario:** During scanning, warehouse discovers that the parcel's destination does not belong to this warehouse's delivery zone.

**Status timeline:**

```
195 (transferred from another Gateway) → Wrong route identified → 219 → Returned to Gateway → Reprocessed by correct warehouse
```

**Key decision points:**

| Action | Key Point |
|--------|-----------|
| Identify wrong route | System alerts or manual review; immediately stop further processing |
| Update status 219 | Record tracking number and correct warehouse information |
| Log in wrong route ledger | Daily count for upstream quality tracking |
| Physically label and consolidate | Place in wrong-route return area; must not be mixed with normal parcels |
| Arrange return to Gateway | Confirm outbound; await Gateway confirmation of receipt |

**Key lesson:** The risk of wrong route parcels is that if accidentally scanned into this warehouse's delivery flow, they will be dispatched to the wrong area, wasting driver capacity and delaying customer receipt. Act upon discovery — this is the minimum requirement.

---

## 案例05 | Case 05
## 错误地址件处理
## Wrong Address Parcel Processing

### 中文版

**场景描述：** 在发货批次核查阶段，发现包裹地址存在明确错误。

**状态时间线：**

```
195 → 进入WR批次核查 → 地址确认无效 → 991 → 下次扫描直接213 → RTS
```

**关键操作节点：**

| 操作步骤 | 要点 |
|----------|------|
| Select Batch选择WR批次 | 须在195画线前完成，是发货前的最后核查机会 |
| 逐票核查地址 | 不得跳过或批量确认，每票须独立判断 |
| 地址无法修正 → 打991 | 系统记录该包裹为无效地址 |
| 下次扫描直接转213 | 无需再次人工判断，系统自动处理 |
| 213入库后启动RTS | 按第七章RTS流程执行 |

**经验总结：** WR批次核查是防止无效地址件进入配送流程的最关键防线。跳过该环节将导致司机将无法送达的包裹带出仓库，造成运力浪费并在返仓后仍需入库处理。

### English Version

**Scenario:** During dispatch batch verification, a parcel is found to have a clearly invalid address.

**Status timeline:**

```
195 → WR batch verification → Address confirmed invalid → 991 → Next scan routes directly to 213 → RTS
```

**Key decision points:**

| Action | Key Point |
|--------|-----------|
| Select WR batch in Select Batch | Must be completed before status 195 line-drawing; last verification opportunity before dispatch |
| Verify address parcel by parcel | Cannot be skipped or batch-confirmed; each parcel requires independent judgment |
| Address cannot be corrected → update 991 | System records parcel as invalid address |
| Next scan routes directly to 213 | No further manual intervention needed; system handles automatically |
| Initiate RTS after 213 storage | Follow Chapter 7 RTS process |

**Key lesson:** WR batch verification is the most critical defense against invalid-address parcels entering the delivery flow. Skipping this step results in drivers carrying undeliverable parcels out of the warehouse, wasting delivery capacity, and still requiring storage processing upon return.

---

## 案例06 | Case 06
## 破损件入库处理
## Damaged Parcel Storage Processing

### 中文版

**场景描述：** 入库扫描时发现包裹外包装严重破损，内容物部分外露。

**状态时间线：**

```
200（扫描时发现破损）→ 停止配送流程 → 拍照记录 → 213入库（破损件专区）
```

**关键操作节点：**

| 操作步骤 | 要点 |
|----------|------|
| 发现破损，停止操作 | 不得继续扫描入正常配送批次 |
| 拍照记录 | 运单号正面 + 破损部位 + 货物状态，三张以上 |
| 填写破损说明 | 在系统中选择破损原因，详细描述损坏情况 |
| 213入库，破损件专区 | 与正常件严格分开，粘贴"禁止分拣"标签 |
| 通知主管 | 由主管决定是否启动赔付调查流程 |

**关键原则：** 破损件无论地址是否正确，一律不进入配送流程。地址正确的破损件送到客户手中，后果比未送达更严重——客户投诉内容变为"收到损坏商品"，赔付金额通常高于"未收到包裹"。

**经验总结：** 破损件的识别须在入库扫描前完成。扫描后再发现破损，处理成本显著上升。建议在卸货区设置目视检查环节，作为扫描前的标准步骤。

### English Version

**Scenario:** During intake scanning, a parcel is found with severely damaged outer packaging and partially exposed contents.

**Status timeline:**

```
200 (damage discovered during scan) → Stop delivery process → Photograph and document → 213 storage (damaged parcel zone)
```

**Key decision points:**

| Action | Key Point |
|--------|-----------|
| Damage found — stop processing | Must not continue scanning into normal dispatch batch |
| Photograph and document | At least 3 photos: tracking number face + damage location + cargo condition |
| Enter damage description | Select damage reason in system; describe damage in detail |
| 213 storage, damaged parcel zone | Strictly separated from normal parcels; affix "Do Not Sort" label |
| Notify supervisor | Supervisor determines whether to initiate compensation investigation |

**Critical principle:** Damaged parcels must not enter the delivery flow regardless of address correctness. Delivering a damaged parcel to a customer has more severe consequences than non-delivery — the complaint becomes "received damaged goods," and compensation amounts are typically higher than "package not received."

**Key lesson:** Damage identification must be completed before intake scanning. Damage discovered after scanning significantly increases handling cost. A visual inspection station at the unloading area is recommended as a standard pre-scan step.

---

## 案例07 | Case 07
## 丢失件（207）处理
## Lost Parcel — Status 207

### 中文版

**场景描述：** 仓库接到上游通知，某票包裹经调查确认丢失，已完成赔付，系统标记为207。

**状态时间线：**

```
218（断更超4天）→ 调查无法找回 → 207（由KA账户打入）→ 结案
```

**关键操作节点：**

| 操作步骤 | 要点 |
|----------|------|
| 收到207通知 | 在仓库系统中标记，确认实物状态 |
| 核查仓库是否有该包裹实物 | 若有实物，立即上报，不得自行处置 |
| 确认不再配送 | 207包裹禁止安排任何配送操作 |
| 配合提供操作记录 | 如上游要求，提供该票包裹的历史操作记录 |

**经验总结：** 207状态由上游赔付部门（KA账户）操作，代表赔付流程已完成。仓库层面的职责是核查实物状态并配合提供历史记录。任何在207状态后进行配送的行为，都可能导致合规风险（客户已获赔，再次送货属于重复配送）。

### English Version

**Scenario:** Warehouse receives upstream notification that a parcel has been confirmed lost after investigation, compensation has been completed, and the system is marked 207.

**Status timeline:**

```
218 (tracking stall over 4 days) → Investigation unable to locate parcel → 207 (applied by KA account) → Case closed
```

**Key decision points:**

| Action | Key Point |
|--------|-----------|
| Receive 207 notification | Flag in warehouse system; confirm physical status |
| Check whether physical parcel is in warehouse | If found, immediately report — no independent disposal |
| Confirm no further delivery | Delivery of any kind is prohibited for status 207 parcels |
| Cooperate in providing operation records | If upstream requires, provide full historical operation record for this parcel |

**Key lesson:** Status 207 is applied by the upstream compensation department (KA account), indicating the compensation process is complete. The warehouse's responsibility is to verify physical status and cooperate in providing historical records. Any delivery action taken after status 207 creates compliance risk — the customer has already been compensated, and re-delivery constitutes a duplicate shipment.

---

## 案例08 | Case 08
## 二次配送成功
## Second Delivery — Success

### 中文版

**场景描述：** 包裹两次配送失败入库213后，客户联系客服提供新地址，安排二次配送成功。

**状态时间线：**

```
213 → 220（Open Case，新单号生成）→ 202 → 228 ✓
```

**关键操作节点：**

| 操作步骤 | 要点 |
|----------|------|
| 客服确认客户新地址 | 须有书面记录，不接受口头传达 |
| 进入Incident Management系统 | 选择对应仓库，最近两个月内筛选 |
| Open Case，填写申请信息 | 原单号、原因、新地址、客服记录编号 |
| 系统生成新单号 | 在包裹上粘贴新单号标签，建立原单号与新单号的对应记录 |
| 状态更新为220，重新进入配送批次 | 按新单号处理，视为全新包裹 |
| 成功送达，更新228 | 上传合格POD |

**经验总结：** 二次配送的关键前提是客户联系的真实性与地址修正的可靠性。在没有客服确认记录的情况下发起二次配送，若再次失败，责任认定将出现争议。

### English Version

**Scenario:** After two delivery failures and entry to storage 213, the customer contacts customer service with a new address. Second delivery is arranged and succeeds.

**Status timeline:**

```
213 → 220 (Open Case, new tracking number generated) → 202 → 228 ✓
```

**Key decision points:**

| Action | Key Point |
|--------|-----------|
| Customer service confirms new address | Written record required; verbal-only communication not accepted |
| Access Incident Management system | Select correct warehouse; filter within last two months |
| Open Case, fill in application | Original tracking number, reason, new address, CS record reference |
| System generates new tracking number | Affix new tracking number label to parcel; record mapping of original to new number |
| Update to 220, re-enter dispatch batch | Treat as new parcel under new tracking number |
| Successful delivery, update 228 | Upload valid POD |

**Key lesson:** The critical prerequisite for second delivery is the authenticity of the customer's contact and the reliability of the address correction. Initiating second delivery without a customer service confirmation record creates accountability disputes if the delivery fails again.

---

## 案例09 | Case 09
## 二次配送再次失败，永久入库
## Second Delivery Fails Again — Permanent Storage

### 中文版

**场景描述：** 二次配送（220）执行后再次失败，包裹永久入库。

**状态时间线：**

```
220 → 202 → 配送失败 → 211返仓 → 213（永久入库）
```

**关键决策：** 二次配送失败后，该包裹不再有任何重新配送的资格。仓库主管须在系统中明确标记为永久入库，并在台账中注明"二配失败，永久入库"。

**后续处置：** 根据公司政策，永久入库包裹可能需要：
- 按RTS条件退回（如时效允许）
- 进入长期滞留件集中处理批次
- 等待上游账户方指令

**经验总结：** 二次配送是最后一次配送机会，必须充分评估条件后再安排。轻率发起二次配送并再次失败，不仅浪费配送资源，也会占用库位资源，增加后续管理难度。

### English Version

**Scenario:** After Second Delivery (status 220) is executed, delivery fails again. Parcel enters permanent storage.

**Status timeline:**

```
220 → 202 → Delivery fails → 211 return → 213 (permanent storage)
```

**Critical decision:** After Second Delivery fails, the parcel has no further eligibility for any re-dispatch. The warehouse supervisor must explicitly mark it as permanent storage in the system, with a note in the ledger: "Second Delivery failed — permanent storage."

**Subsequent disposition:** Per company policy, permanently stored parcels may need to:
- Be returned via RTS (if timeliness permits)
- Enter the long-term storage batch-processing cycle
- Await instructions from the upstream account holder

**Key lesson:** Second Delivery is the final delivery opportunity and must only be arranged after thorough evaluation of conditions. Carelessly initiating Second Delivery that fails again wastes delivery resources, occupies storage space, and increases subsequent management complexity.

---

## 案例10 | Case 10
## RTS退件完整流程
## Full RTS Process

### 中文版

**场景描述：** 包裹两次配送失败入库213，经评估无二次配送条件，按RTS流程处理完成。

**状态时间线：**

```
213 → 233（RTS Initiated）→ 234（RTS In Transit）→ 230（RTS Completed）✓
```

**关键操作节点：**

| 状态 | 操作 | 要点 |
|------|------|------|
| 233 | 在系统中发起退件，主管审批 | RTS时效从此时开始计算 |
| 整理退件包裹 | 核对数量，不贴"禁止分拣"标签 | RTS件不贴禁止分拣标签 |
| 234 | 包裹实际移交转运或上游取件 | 实际离仓后才可打234，不可提前 |
| 230 | 上游确认接收后打230 | 须等待确认，不可自行关闭 |
| 台账最终记录 | 记录230完成日期与接收方确认信息 | 完整记录备查 |

**经验总结：** RTS流程的三个状态（233→234→230）必须严格按实际操作顺序推进。提前打234或230状态（包裹尚未离仓或上游未确认）是严重的操作违规，将导致数据失真，影响上游对退件状态的判断。

### English Version

**Scenario:** After two delivery failures and entry to storage 213, assessment finds no conditions for second delivery. RTS process initiated and completed.

**Status timeline:**

```
213 → 233 (RTS Initiated) → 234 (RTS In Transit) → 230 (RTS Completed) ✓
```

**Key decision points:**

| Status | Action | Key Point |
|--------|--------|-----------|
| 233 | Initiate return in system; supervisor approval | RTS timeliness clock starts from this point |
| Consolidate return parcels | Verify count; no "Do Not Sort" labels | RTS parcels do not get "Do Not Sort" labels |
| 234 | Parcel physically transferred to transit or collected by upstream | 234 may only be applied after physical departure; advance application prohibited |
| 230 | Applied after upstream confirms receipt | Must await confirmation; cannot be self-closed |
| Final ledger entry | Record 230 completion date and upstream confirmation information | Complete record for audit purposes |

**Key lesson:** The three RTS statuses (233→234→230) must strictly follow the actual operational sequence. Applying 234 or 230 in advance (before physical departure or upstream confirmation) is a serious operational violation that distorts data integrity and impairs upstream visibility of actual return status.

---

## 案例11 | Case 11
## 断更件调查与处置
## Tracking Stall Investigation and Disposition

### 中文版

**场景描述：** 系统显示某包裹超过4天无轨迹更新，触发218断更状态。

**状态时间线：**

```
202（最后轨迹） → 4天无更新 → 218 Scanned Parcel Not Found → 调查 → 找到 → 恢复流程
                                                              → 未找到 → 207
```

**调查步骤：**

1. 查询系统中最后一次扫描节点（时间+地点+操作人）
2. 联系最后扫描节点的仓库或司机确认实物状态
3. 如司机持有该包裹，立即安排返仓或继续配送
4. 如仓库内找到实物，重新扫描恢复流程
5. 如72小时内无法确认实物位置，上报主管，进入丢失调查程序

**经验总结：** 断更件的核查效率取决于操作记录的完整性。每次扫描的操作人记录、司机领件记录是追踪的关键。如果记录不完整，调查难度将大幅上升。

### English Version

**Scenario:** System shows a parcel has had no tracking updates for over 4 days, triggering status 218 (tracking stall).

**Status timeline:**

```
202 (last tracking event) → 4 days no update → 218 Scanned Parcel Not Found → Investigation → Located → Resume flow
                                                                                              → Not located → 207
```

**Investigation steps:**

1. Query system for last scan node (time + location + operator)
2. Contact the warehouse or driver at the last scan node to confirm physical status
3. If driver has the parcel, immediately arrange return or continue delivery
4. If parcel is found in warehouse, re-scan to resume flow
5. If physical location cannot be confirmed within 72 hours, escalate to supervisor and initiate loss investigation

**Key lesson:** The efficiency of tracking stall investigation depends on the completeness of operation records. Each scan's operator record and driver pickup record are critical for tracing. Incomplete records significantly increase investigation difficulty.

---

## 案例12 | Case 12
## 客户拒收，直接RTS
## Customer Refuses Delivery — Direct RTS

### 中文版

**场景描述：** 司机到达时，客户当面明确拒绝签收包裹。

**状态时间线：**

```
202 → 客户拒收 → 211（记录原因：客户拒收）→ 213 → 233 → 234 → 230 ✓
```

**关键操作要点：**

- 司机须在APP中选择"客户拒收"作为失败原因，不得选择其他原因代替。
- 客户拒收不计入231/232的配送失败次数，但须经211返仓后入库213。
- 仓库收到拒收件后，无需评估是否重新配送——客户明确拒收即直接走RTS路径。
- 若客户拒收原因存在争议（客户声称商品有问题），须通知主管，并在系统中详细记录客户说明。

**经验总结：** 客户拒收是一个明确的拒绝信号，不应被误判为"送不到"的失败件而安排再次配送。正确识别拒收原因，直接进入RTS路径，是减少无效运力消耗的关键操作判断。

### English Version

**Scenario:** Upon arrival, the customer explicitly refuses to accept the parcel in person.

**Status timeline:**

```
202 → Customer refuses → 211 (reason: customer refusal) → 213 → 233 → 234 → 230 ✓
```

**Key operating points:**

- Driver must select "Customer Refusal" as the failure reason in the app; substituting other reasons is prohibited.
- Customer refusal does not count toward the 231/232 delivery failure sequence, but must pass through 211 warehouse return before entering storage 213.
- Upon receiving a refusal return, no assessment of re-dispatch is needed — customer refusal means direct RTS.
- If the refusal reason is disputed (customer claims product issue), notify supervisor and document the customer's stated reason in detail in the system.

**Key lesson:** Customer refusal is an unambiguous rejection signal and must not be misclassified as a delivery failure ("could not deliver") and scheduled for re-dispatch. Correctly identifying the refusal reason and proceeding directly to RTS is a key operational judgment that reduces unnecessary capacity waste.

---

## 案例13 | Case 13
## 地址修正后成功配送
## Address Corrected, Successful Delivery

### 中文版

**场景描述：** 包裹地址存在错误，经WR批次核查后在195前完成地址修正，正常配送成功。

**状态时间线：**

```
195 → WR批次核查 → 地址修正 → 200 → 202 → 203 ✓
```

**关键操作要点：**

- 地址修正须在195画线操作完成之前进行，这是操作的时间窗口。
- 修正须基于可靠的信息来源（客服记录、地址数据库），不得凭主观猜测。
- 修正完成后，包裹按正常流程进入200扫描环节，不需要特殊标注。
- 地址修正记录须在系统中留存，便于后续追踪。

**经验总结：** WR批次核查的价值在于此：在包裹进入配送流程之前的最后机会，将地址问题在仓库内解决，避免其进入配送流程后才暴露，节省整个团队的处理成本。

### English Version

**Scenario:** Parcel has an address error. After WR batch verification, address is corrected before status 195. Delivery proceeds and succeeds.

**Status timeline:**

```
195 → WR batch verification → Address correction → 200 → 202 → 203 ✓
```

**Key operating points:**

- Address correction must be completed before the status 195 line-drawing operation — this is the operational time window.
- Corrections must be based on reliable information sources (customer service records, address database); assumption-based corrections are prohibited.
- After correction, parcel enters the normal flow at status 200 scanning without special marking.
- Address correction records must be retained in the system for subsequent tracing.

**Key lesson:** This is the value of WR batch verification: the last opportunity to resolve address problems within the warehouse before the parcel enters the delivery flow, preventing the issue from being exposed during delivery and saving the entire team's processing cost.

---

## 案例14 | Case 14
## 复合异常：破损发现于在途
## Complex Exception: Damage Discovered In Transit

### 中文版

**场景描述：** 司机在配送途中发现包裹已破损，内容物外露。

**状态时间线：**

```
202（已出发）→ 在途发现破损 → 中止配送 → 211返仓 → 213（破损件）
```

**关键操作要点：**

| 操作步骤 | 要点 |
|----------|------|
| 司机中止配送 | 不得将破损件送至客户，避免引发更严重投诉 |
| 在APP中记录失败原因 | 选择"包裹破损"，不得选择其他原因 |
| 拍照记录（在途现场） | 在实际发现破损位置拍照，包括车内场景 |
| 当日返仓，打211 | 说明情况，按破损件标准移交 |
| 仓库完成213入库 | 按破损件流程处理（见第五章6.4节） |

**经验总结：** 在途发现破损时，司机不得擅自决定将包裹送达（哪怕客户可能愿意接受损坏的货物），因为这将使公司处于更不利的赔付举证位置。正确做法是记录现场并返仓，由主管决定后续处置。

### English Version

**Scenario:** Driver discovers during delivery that the parcel is damaged with contents exposed.

**Status timeline:**

```
202 (departed) → Damage discovered in transit → Delivery suspended → 211 return → 213 (damaged parcel)
```

**Key decision points:**

| Action | Key Point |
|--------|-----------|
| Driver suspends delivery | Must not deliver damaged parcel to customer — avoids triggering more severe complaints |
| Record failure reason in app | Select "Parcel Damaged"; other reasons are prohibited |
| Photograph (at discovery location) | Photo at actual point of discovery, including in-vehicle context |
| Same-day return, update 211 | Explain situation; transfer per damaged parcel standards |
| Complete 213 storage at warehouse | Process per damaged parcel procedure (see Ch. 5, Sec. 6.4) |

**Key lesson:** When damage is discovered in transit, the driver may not unilaterally decide to deliver the parcel (even if the customer might accept damaged goods), because this places the company in a weaker evidentiary position for compensation claims. The correct approach is to document the scene and return to the warehouse; the supervisor determines subsequent disposition.

---

## 案例15 | Case 15
## 超30天长期滞留件集中处理
## Over-30-Day Long-Term Storage Batch Processing

### 中文版

**场景描述：** 仓库库存盘点发现一批包裹在213状态下滞留超过30天，需集中处理。

**状态时间线：**

```
213（入库日期超30天）→ 集中盘点确认 → 粘贴"禁止分拣"标签 → 集中退回（RTS路径）→ 230 ✓
```

**集中处理操作规范：**

| 操作步骤 | 要点 |
|----------|------|
| 定期库存盘点 | 每周对213库存按入库日期排序，识别超期件 |
| 核查包裹状态 | 确认是否有客户联系记录或二配申请，未处置的按超期件处理 |
| 集中贴"禁止分拣"标签 | 所有超期件（非RTS）均须贴标 |
| 提交主管审批 | 超期件集中退回须有主管书面审批记录 |
| 按RTS流程退回 | 233 → 234 → 230，完成台账记录 |

**经验总结：** 超期件是仓库库存管理失控的直接体现。预防超期件的最有效方式是每日完成211件的决策处置，不让包裹在213中无计划停留。定期库存盘点是兜底机制，而非主要管理手段。

### English Version

**Scenario:** Warehouse inventory audit discovers a batch of parcels that have been in status 213 for over 30 days, requiring batch processing.

**Status timeline:**

```
213 (storage date over 30 days) → Batch audit confirmation → Affix "Do Not Sort" labels → Batch return (RTS path) → 230 ✓
```

**Batch processing operating standards:**

| Action | Key Point |
|--------|-----------|
| Regular inventory audit | Weekly: sort 213 inventory by storage date; identify over-age parcels |
| Verify parcel status | Check for any customer contact records or second delivery applications; unprocessed items treated as over-age |
| Affix "Do Not Sort" labels in batch | All over-age parcels (non-RTS) must be labeled |
| Submit for supervisor approval | Batch return of over-age parcels requires written supervisor approval |
| Return via RTS process | 233 → 234 → 230; complete ledger records |

**Key lesson:** Over-age parcels are a direct indicator of warehouse inventory management failure. The most effective prevention is completing disposition decisions for all 211 returns on the same day, never allowing parcels to remain in 213 without a plan. Regular inventory audits are a backstop mechanism, not the primary management tool.

---

---

# 附录 | Appendix
# 状态码速查表 | Status Code Quick Reference

---

| 状态码 | 英文名称 | 中文名称 | 责任阶段 |
|--------|----------|----------|----------|
| 190 | Order Received | 订单录入 | 上游 |
| 199 | Gateway Transit | 分拣中心扫描 | 上游 |
| 195 | Gateway Transit Out | 分拣中心转出 | 上游→末端交接点 |
| 200 | Parcel Scanned | 仓库扫描入库 | 末端仓 |
| 202 | In Transit | 配送中 | 末端仓 / 司机 |
| 203 | Delivered | 已送达 | 司机 |
| 207 | Parcel Lost | 包裹丢失（已赔付） | 上游KA账户 |
| 211 | Return Office For Transit | 返回配送仓 | 末端仓 |
| 213 | Send To Storage | 入库（待处置） | 末端仓 |
| 218 | Scanned Parcel Not Found | 断更件 | 末端仓 |
| 219 | Found Wrong Route | 错区件 | 末端仓 |
| 220 | Second Delivery | 二次配送 | 末端仓 |
| 228 | Second Delivered | 二次配送送达 | 司机 |
| 230 | Return To Sender Completed | 退件完成 | 末端仓 / 上游 |
| 231 | Failed Delivery Retry 1 | 第一次配送失败 | 司机 |
| 232 | Failed Delivery Retry 2 | 第二次配送失败 | 司机 |
| 233 | RTS Initiated | 发起退件 | 末端仓 |
| 234 | RTS In Transit | 退件转运中 | 末端仓 / 上游 |
| 255 | Gateway To Gateway Transit | 不同口岸转运 | 上游网络 |
| 991 | （内部标记）Wrong Address Confirmed | 无效地址确认 | 末端仓 |

---

| Status | English Name | Chinese Name | Responsible Phase |
|--------|-------------|--------------|-------------------|
| 190 | Order Received | 订单录入 | Upstream |
| 199 | Gateway Transit | 分拣中心扫描 | Upstream |
| 195 | Gateway Transit Out | 分拣中心转出 | Upstream → Last-Mile Handover |
| 200 | Parcel Scanned | 仓库扫描入库 | Last-Mile Warehouse |
| 202 | In Transit | 配送中 | Last-Mile / Driver |
| 203 | Delivered | 已送达 | Driver |
| 207 | Parcel Lost | 包裹丢失（已赔付） | Upstream KA Account |
| 211 | Return Office For Transit | 返回配送仓 | Last-Mile Warehouse |
| 213 | Send To Storage | 入库（待处置） | Last-Mile Warehouse |
| 218 | Scanned Parcel Not Found | 断更件 | Last-Mile Warehouse |
| 219 | Found Wrong Route | 错区件 | Last-Mile Warehouse |
| 220 | Second Delivery | 二次配送 | Last-Mile Warehouse |
| 228 | Second Delivered | 二次配送送达 | Driver |
| 230 | Return To Sender Completed | 退件完成 | Last-Mile / Upstream |
| 231 | Failed Delivery Retry 1 | 第一次配送失败 | Driver |
| 232 | Failed Delivery Retry 2 | 第二次配送失败 | Driver |
| 233 | RTS Initiated | 发起退件 | Last-Mile Warehouse |
| 234 | RTS In Transit | 退件转运中 | Last-Mile / Upstream |
| 255 | Gateway To Gateway Transit | 不同口岸转运 | Upstream Network |
| 991 | Wrong Address Confirmed (Internal) | 无效地址确认 | Last-Mile Warehouse |

---

---

# 培训考核标准 | Training Assessment Standards

---

## 中文版

新员工须在完成本手册全部章节学习后，通过以下考核方可独立上岗：

**知识考核（笔试）**

| 考核模块 | 考核内容 | 合格分数 |
|----------|----------|----------|
| 生命周期理解 | 状态流转路径、三个最终结果、195责任边界 | 80分 |
| 异常件识别 | 五类异常件的判断标准与处置方向 | 80分 |
| 213管理 | 入库触发条件、分类标准、标签规范 | 80分 |
| RTS与二配 | 适用条件、操作顺序、优先级原则 | 80分 |
| POD标准 | 合格标准、不合格情形、法律意义 | 80分 |

**实操考核（现场）**

| 考核项目 | 考核标准 |
|----------|----------|
| 独立完成200扫描与分类 | 无错误，速度达到标准 |
| 正确识别并处置异常件 | 给定场景下判断准确 |
| 完成213入库全流程 | 包括拍照、分类、标签、台账记录 |
| 模拟RTS发起操作 | 系统操作步骤正确，状态顺序无误 |

**考核未通过处理：** 任一模块未达合格分数，须在3个工作日内重新培训并参加补考，补考仍未通过者，延迟独立上岗资格。

---

## English Version

New employees must pass the following assessments after completing all chapters of this handbook before operating independently:

**Knowledge Assessment (Written)**

| Module | Content | Passing Score |
|--------|---------|---------------|
| Life cycle comprehension | Status flow paths, three final outcomes, 195 responsibility boundary | 80 |
| Exception identification | Identification criteria and disposition for five exception categories | 80 |
| 213 management | Storage triggers, categorization standards, label requirements | 80 |
| RTS and Second Delivery | Eligibility conditions, operational sequence, priority principle | 80 |
| POD standards | Compliance standards, non-compliance scenarios, legal significance | 80 |

**Practical Assessment (On-Site)**

| Assessment Item | Standard |
|-----------------|---------|
| Independent 200 scanning and classification | Error-free; meets speed standard |
| Correctly identify and disposition exception parcels | Accurate judgment in given scenarios |
| Complete 213 storage end-to-end | Including photography, categorization, labeling, ledger entry |
| Simulate RTS initiation | System operation steps correct; status sequence error-free |

**Handling assessment failure:** Any module below passing score requires re-training and re-assessment within 3 business days. Continued failure results in delayed independent work authorization.

---

**文件版本 | Document Version:** 1.0
**生效日期 | Effective Date:** 2026-06-03
**适用范围 | Scope:** 所有末端配送仓新入职员工 | All new employees at last-mile delivery stations
**文件所有人 | Document Owner:** 仓库运营管理部门 | Warehouse Operations Management
