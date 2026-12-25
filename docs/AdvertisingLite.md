# 去广告 Lite（blackmatrix7）

2026-12-25，Jason 提供一份 Quantumult X 懒人配置（`Quantumult_Profiles.conf`），要求检查其中去广告配置是否可用、有效，并转换成每个客户端都能使用的版本。本文档记录核查结论和转换结果。

## 懒人配置里的去广告部分核查

配置里和去广告相关的共三处：

| 配置项 | 来源 | 核查结果 |
| --- | --- | --- |
| `[filter_remote]` 去广告分流 | ConnersHua/RuleGo `Advertising.list` | ❌ **已失效**：该仓库 2023-11-11 已清空（只剩空 README），链接 404，圈X 里这条分流现在拉不到、等于没装 |
| `[rewrite_remote]` 去广告 | blackmatrix7/ios_rule_script `AdvertisingLite.conf` | ✅ 可用：仓库持续维护（2026-10 仍有提交），文件头更新时间 2025-07-12，约 1229 条拦截重写、MITM 域名约 902 个 |
| `[rewrite_remote]` Youtube去广告 | ddgksf2013/Rewrite `YoutubeAds.conf` | ✅ 可用：更新时间 2025-03-09，核心脚本就是 Maasea 的 youtube.response.js，和本仓库 YouTube 去广告模块同源 |

结论：这份懒人配置的去广告**一半有效**——重写部分（AdvertisingLite + YoutubeAds）能用，分流部分（Advertising.list）已经死了，装了这份配置的人实际上只有重写在拦广告。

## 转换结果：五客户端版

AdvertisingLite 作者 blackmatrix7 官方就维护了五个客户端版本，不需要手工转换，直接收录官方链接（索引收录，文件指向原仓库，跟随作者更新）：

- Shadowrocket：https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/Shadowrocket/AdvertisingLite/AdvertisingLite.sgmodule
- Loon：https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/Loon/AdvertisingLite/AdvertisingLite.plugin
- Quantumult X：https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/QuantumultX/AdvertisingLite/AdvertisingLite.conf
- Surge：https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/Surge/AdvertisingLite/AdvertisingLite.sgmodule
- Stash：https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rewrite/Stash/AdvertisingLite/AdvertisingLite.stoverride

一键导入页面已加入此条：https://xcm912.github.io/muse-shadowrocket/ （顶部切换客户端，点「一键导入」）。

YoutubeAds 的圈X 版链接已补到页面 YouTube 去广告卡片的 Quantumult X 客户端下；小火箭版用本仓库自维护的 YouTube-adblock.sgmodule（同源脚本）。

## 这条规则是什么

- 纯 URL 重写拦截：约 1229 条 `reject` / `reject-dict` / `reject-200` 规则，拦各 App 的开屏、横幅、弹窗广告接口，**不引用任何外部脚本**，信任面比脚本类去广告小得多。
- 需要 MITM：解密域名约 902 个，范围较宽，装之前确认能接受；客户端里要开启 HTTPS 解密并信任证书。
- 和 yfamily 精选里的去广告三档（融合 / mix / mix+）是同类产品，**选一类装即可，不要叠加**，叠加只会增加 MITM 范围和误杀概率。

## 失效分流的替代

懒人配置里死掉的 Advertising 分流，可用 blackmatrix7 官方 Advertising 规则集替代（分流规则不是模块，不能一键导入，需在客户端分流/规则集里手动添加链接并设为 REJECT）：

- Shadowrocket / Loon / Surge：`https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/<客户端>/Advertising/Advertising.list`（客户端名 Shadowrocket、Loon、Surge）
- Quantumult X：https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/QuantumultX/Advertising/Advertising.list （文件较大，约 12MB）
- Stash：用 Clash 格式 https://raw.githubusercontent.com/blackmatrix7/ios_rule_script/master/rule/Clash/Advertising.yaml 做 rule-provider

## 验证情况

- 2026-12-25 核查：三处来源逐一确认存活/失效，AdvertisingLite 小火箭版文件头、段落结构、脚本引用（无）已实际读取确认，五客户端文件均存在于官方仓库。
- 未验证实际去广告效果，以 Jason 真机实测为准。
