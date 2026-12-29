# 精选收录（来自 yfamily）

2026-12-25，Jason 选定从 [yfamilys.com](https://yfamilys.com/) 精选收录常用去广告和工具类规则，五个客户端（Shadowrocket / Loon / Quantumult X / Surge / Stash）版本配齐。

## 来源与收录方式

- yfamily 由 deezertidal 维护，五个客户端各有一个 GitHub 仓库（shadowrocket-rules / private / QuantumultX-Rewrite / Surge_Module / stash-override），规则文件托管在 yfamilys.com，文件头标注自动维护。
- 本仓库只做**索引收录**：页面和本文档记录名称、用途、各客户端链接和验证结果，规则文件本身仍指向原站，保证作者更新时这边自动跟随；不复制文件进本仓库（来源授权不明，且复制后会与上游脱节）。
- 一键导入页面：https://xcm912.github.io/muse-shadowrocket/ ，顶部可切换客户端，点「一键导入」跳对应客户端安装。

## 验证情况（2026-12-25）

- 初选 19 条、抽查 25 个链接，**全部能打开、无 404**，五客户端格式转换正确（Loon DSL / QX rewrite / Surge sgmodule / Stash YAML）。
- **剔除 4 条**：高德地图去广告、知乎去广告（脚本行/重写分隔符语法错误，疑似失效）；Four in One（实为给 yfamily 导流的搜索重定向，不是去广告）；番茄小说去广告（无作者、整域拦截 bytedance.com，误杀面过大）。
- **保留但标注待真机验证**：京东历史价格、奈飞双字幕+评分、Sub-Store、BoxJS（小火箭版脚本定义有换行/前缀可疑，能否导入需 Jason 真机确认）。
- 验证边界：只验证了链接存活、文件格式和脚本引用域名，**未验证脚本内容和实际去广告效果**，以 Jason 真机实测为准。

## 信任前提

这些规则绝大多数需要 MITM（HTTPS 解密），且引用 raw.githubusercontent.com 上的第三方脚本（以 ddgksf2013、deezertidal/private 为主）。脚本能看到解密后的对应 App 数据，装之前请确认信任来源；不信任就不要装。

## 收录清单

### 去广告（启动页融合）

APP 启动页去广告融合版，覆盖大量 App 开屏广告接口与广告域名（约 2000 行）。三档去广告选一档装即可，不要叠加。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/startingad.module
- Loon：https://yfamilys.com/plugin/startingad.plugin
- Quantumult X：https://yfamilys.com/rewrite/startingad.conf
- Surge：https://yfamilys.com/module/startingad.sgmodule
- Stash：https://yfamilys.com/stoverride/startingad.stoverride

### 去广告 mix

启动页去广告加强版（ultra），拦截面比融合版更大。三档选一档，装了这档就别再装融合版。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/adultra.module
- Loon：https://yfamilys.com/plugin/adultra.plugin
- Quantumult X：https://yfamilys.com/rewrite/adultra.conf
- Surge：https://yfamilys.com/module/adultra.sgmodule
- Stash：https://yfamilys.com/stoverride/adultra.stoverride

### 去广告 mix+

最强档（ultra+，约 1.1 万行、MITM 域名表巨大），拦截最全但性能与误杀风险最高，慎装。三档选一档。

- 标签：去广告、精选、慎装；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/adultraplus.module
- Loon：https://yfamilys.com/plugin/adultraplus.plugin
- Quantumult X：https://yfamilys.com/rewrite/adultraplus.conf
- Surge：https://yfamilys.com/module/adultraplus.sgmodule
- Stash：https://yfamilys.com/stoverride/adultraplus.stoverride

### 哔哩哔哩去广告

B站去广告，附带 1080P/4K 画质相关脚本，不纯是去广告。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/biliad.module
- Loon：https://yfamilys.com/plugin/biliad.plugin
- Quantumult X：https://yfamilys.com/rewrite/biliad.conf
- Surge：https://yfamilys.com/module/biliad.module
- Stash：https://yfamilys.com/stoverride/biliad.stoverride

### 微博去广告

微博 App 去广告。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/weiboad.module
- Loon：https://yfamilys.com/plugin/weiboad.plugin
- Quantumult X：https://yfamilys.com/rewrite/weiboad.conf
- Surge：https://yfamilys.com/module/weiboad.module
- Stash：https://yfamilys.com/stoverride/weiboad.stoverride

### 微信公众号去广告

微信公众号文章页去广告。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/wechatad.module
- Loon：https://yfamilys.com/plugin/wechatad.plugin
- Quantumult X：https://yfamilys.com/rewrite/wechatad.conf
- Surge：https://yfamilys.com/module/wechatad.module
- Stash：https://yfamilys.com/stoverride/wechatad.stoverride

### 喜马拉雅去广告

喜马拉雅 App 去广告，MITM 用通配域名，范围较宽。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/xmlyad.module
- Loon：https://yfamilys.com/plugin/xmlyad.plugin
- Quantumult X：https://yfamilys.com/rewrite/xmlyad.conf
- Surge：https://yfamilys.com/module/xmlyad.module
- Stash：https://yfamilys.com/stoverride/xmlyad.stoverride

### 京东历史价格

京东商品页展开查看历史价格走势。格式可疑（脚本定义换行），待真机验证能否导入。

- 标签：工具、精选、待验证；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/HistoryPrice.sgmodule
- Loon：https://yfamilys.com/plugin/Price.plugin
- Quantumult X：https://yfamilys.com/rewrite/Price.conf
- Surge：https://yfamilys.com/module/HistoryPrice.sgmodule
- Stash：https://yfamilys.com/stoverride/HistoryPrice.stoverride

### 奈飞双字幕+评分

Netflix 双字幕与豆瓣评分显示。格式可疑（脚本定义换行），待真机验证。

- 标签：工具、精选、待验证；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/netflix_rating.sgmodule
- Loon：https://yfamilys.com/plugin/Ratings.plugin
- Quantumult X：https://yfamilys.com/rewrite/Ratings.conf
- Surge：https://yfamilys.com/module/netflix_rating.sgmodule
- Stash：https://yfamilys.com/stoverride/netflix_rating.stoverride

### 多重搜索

Google 搜索关键词多重跳转，纯 302 重写无脚本。

- 标签：工具、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/multisearch.module
- Loon：https://yfamilys.com/plugin/multisearch.plugin
- Quantumult X：https://yfamilys.com/rewrite/multisearch.conf
- Surge：https://yfamilys.com/module/multisearch.module
- Stash：https://yfamilys.com/stoverride/multisearch.stoverride

### Sub-Store 订阅管理

订阅节点过滤/整合/修改/同步工具（Peng-YM）。格式可疑，待真机验证；无 Loon/QX 版。

- 标签：工具、精选、待验证；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/substore.sgmodule
- Surge：https://yfamilys.com/module/substore.sgmodule
- Stash：https://yfamilys.com/stoverride/substore.stoverride

### 油价提醒

油价变动定时提醒。需手动填省份参数；文件注明共用公开 apikey，建议自备。无 Loon/QX 版。

- 标签：工具、精选、需配置；需 MITM：否
- Shadowrocket：https://yfamilys.com/module/oil.module
- Surge：https://yfamilys.com/module/oil.module
- Stash：https://yfamilys.com/stoverride/oil.stoverride

### BoxJS

脚本数据管理面板（chavyleung），很多签到/工具脚本依赖它。格式可疑，待真机验证；无 Loon/QX 版。

- 标签：工具、精选、待验证；需 MITM：否
- Shadowrocket：https://yfamilys.com/module/boxjs.sgmodule
- Surge：https://yfamilys.com/module/boxjs.sgmodule
- Stash：https://yfamilys.com/stoverride/boxjs.stoverride

### 人人视频去广告

人人视频/多多视频去广告。

- 标签：去广告、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/rrsp.module
- Loon：https://yfamilys.com/plugin/rrsp.plugin
- Quantumult X：https://yfamilys.com/rewrite/rrsp.conf
- Surge：https://yfamilys.com/module/rrsp.module
- Stash：https://yfamilys.com/stoverride/rrsp.stoverride

### 淘票票评分

支付宝内淘票票显示评分。

- 标签：工具、精选；需 MITM：是
- Shadowrocket：https://yfamilys.com/module/tpp.module
- Loon：https://yfamilys.com/plugin/tpp.plugin
- Quantumult X：https://yfamilys.com/rewrite/tpp.conf
- Surge：https://yfamilys.com/module/tpp.module
- Stash：https://yfamilys.com/stoverride/tpp.stoverride

## 哔哩哔哩增强 bilibiliEx（2026-12-29 Jason 推荐收录）

- 来源：nekosayax/bilibiliEx（AGPL-3.0），轻量化 B 站增强，2026-12-29 仍在更新；致谢 Biliverse、kokoryh。
- 功能：去开屏/信息流/播放页/评论区广告，精简推广与活动入口，首页/搜索/关注/我的页/底栏可自定义，直播强制最高画质，后台播放限制去除，CDN 优化（PCDN/MCDN 转正常 CDN、屏蔽 P2P），解锁付费个性装扮；App 内「我的→bilibiliEx」可调开关。
- 客户端：官方仅 Surge（.sgmodule）、Loon（.lpx）、Egern（.yaml）；无小火箭/圈X/Stash 官方版，Surge 版含 Map Local、Body Rewrite jq 与模块参数，小火箭兼容性未验证，故卡片只挂 Surge/Loon。小火箭用户用既有「哔哩哔哩去广告」（biliad）。
- 信任/MITM：需 MITM 解密 B 站 api/grpc 域名，远程脚本（作者仓库 scripts/）处理接口响应，能看到解密后的 B 站接口数据；不信任勿装。勿与 biliad 同时启用。
- 验证：链接与脚本引用 2026-12-29 核对存活；真机效果待 Jason 确认。
- 小火箭适配版（2026-12-29 应 Jason 要求）：`modules/bilibiliEx.sgmodule`，上游 22 条脚本原样引用（参数按官方默认烘焙），Surge 专有 Map Local 与 Body Rewrite(jq) 用本站适配脚本 `modules/scripts/bilibiliEx-sr.js` 等价实现，DEST-PORT 改 REJECT，MITM 主机名加 %APPEND%。语法已核对，脚本逻辑未真机验证，待 Jason 实测开屏/信息流/播放页与「我的→bilibiliEx」设置页。
