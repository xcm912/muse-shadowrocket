# mingforge 分流规则精选（Ordiluna / ios-rules）

来源：https://mingforge.github.io/ （Ordiluna），仓库 https://github.com/mingforge/ios-rules ，GPL-3.0，每日自动更新。
上游致谢含 blackmatrix7、v2fly/domain-list-community、fmz200、anti-AD、ACL4SSR、Cats-Team/AdRules 等；mingforge 做多源合并与 11 客户端格式转换。

## 站点盘点（2026-12-28 核查）
- 分流 rule 1,772 个服务、去广告 filter 762 条、重写 rewrite 12 条、图标 19 个合集。
- 去广告 filter 多为单 App 净化片段（fmz200 等），与本站已有去广告三档/Lite 重叠，未批量收录；重写 12 条多为小工具，未收录。
- 本次精选 12 条常用分流，做成五客户端一键导入：小火箭/Surge/Loon/Stash 为本站包装模块（引用上游规则集自动更新），圈X 一键加 filter_remote 并设策略。

## 收录清单与策略
| 规则 | 策略 | 规模 | 说明 |
|---|---|---|---|
| 去广告域名集 AdBlock | REJECT | 112,778 | anti-AD/ACL4SSR/Cats-Team 合并；与分流去广告修复版（29万）二选一，勿叠加 |
| 国内直连 ChinaMax | DIRECT | 123,114 | 国内域名/IP 直连 |
| 局域网直连 Lan | DIRECT | 142 | 内网地址直连 |
| 运营商劫持拦截 Hijacking | REJECT | 228 | 劫持/弹窗注入域名 |
| 隐私追踪拦截 Privacy | REJECT | 39,936 | 追踪统计域名，可能影响统计/登录 |
| 全球媒体 GlobalMedia | PROXY | 2,341 | 流媒体走代理 |
| 全球AI GlobalAI | PROXY | 879 | AI 服务走代理 |
| Telegram | PROXY | 63 | 含 IP 段 |
| Netflix | PROXY | 1,626 | 含 IP 段 |
| YouTube分流 | PROXY | 199 | 分流非去广告 |
| GitHub | PROXY | 74 | 代码托管 |
| 开发者 Developer | PROXY | 770 | 开发者服务 |

## 注意事项
- 全部为分流规则，不需要 MITM。
- ChinaMax / Privacy / GlobalMedia：小火箭、Surge、圈X 为全量（RULE-SET+DOMAIN-SET）；Loon、Stash 上游只有精简版，覆盖较少。
- PROXY 策略走你配置里的代理策略组；DIRECT/REJECT 为内置策略。
- 包装模块头部 `#!url=` 走 ddgit 代理更新；规则集本体引用 mingforge 上游 raw 链接，每日跟随更新。
- 验证：2026-12-28 逐条验证 12 条 × 五客户端上游链接全部 200、格式抽查正常；真机效果待 Jason 实测。

## 持续关注
Jason 2026-12-28 要求长期关注此站：有更新/新增好规则及时更新或加入本站。已设每周自动检查（对比 index.json 计数与新增服务），有值得收录的新增再上架并通知。

## 叮咚买菜净化（2026-12-28 应 Jason 实测反馈加入）

- 来源：fmz200/wool_scripts（奶思），经 mingforge 同步，文件日期 2026-11-11；五客户端版在 mingforge `rewrite/` 目录，圈X 为 snippet 重写。
- 内容：开屏广告 `maicai.api.ddxq.mobi/advert/`、首页弹窗 `getHomeAdPop`、VIP 弹窗/我的页 VIP 栏、首页悬浮窗、购物车 VIP 引导、订单推荐拦截，另拦 3 个追踪域名；含脚本净化（ddxq.js），需 MITM（maicai/gw/user.api.ddxq.mobi）。
- 注意：作者注明某些 App 要清缓存或重装拦截才生效；Jason 真机效果待确认。背景：去广告 Lite 上游 2025-07 停更，单用拦不住叮咚广告。

## 广告SDK拦截（门禁/小众App，2026-12-28）

- 背景：Jason 反馈「叮咚门禁」App 开广告（非叮咚买菜，买菜净化卡已撤下）；mingforge 762 条单 App 净化与 yfamily 均无门禁类专用规则。
- 做法：自写模块 `modules/AdSDK-block.sgmodule`，域名拦截通用广告 SDK（穿山甲 pangolin/pglstatp、优量汇 gdt/e.qq/ugdtimg、快手 adkwai/kwad、百度 mobads、Sigmob 等），无需 MITM。
- 副作用：通用 SDK 域名，其他 App 的激励广告（看广告领奖励）可能受影响；若门禁广告来自自有服务器下发而非广告 SDK，此模块拦不住，需抓包看域名再补。
- 验证：链接/格式已核对；真机效果待 Jason 确认。
