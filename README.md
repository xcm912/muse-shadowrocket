# muse-shadowrocket

Jason 的小火箭（Shadowrocket）规则仓库，由 Lucky 维护。

**📱 一键导入页面：https://rules.aluckymickey.eu.org/**（在装了小火箭的 iPhone 上打开，点规则的「一键导入」自动跳到小火箭安装；电脑上打开则复制链接手动导入）

这里存放为 Jason 编写或从其他客户端（如 Loon、Surge）转换过来的小火箭模块（`.sgmodule`）。每条规则都必须有配套说明，写清楚它是干什么的、每一条规则拦的是什么、怎么导入、有什么注意事项，避免以后忘了这是什么规则。

> ⚠️ 本仓库是公开仓库。规则里不要写任何私人信息：不要放账号、密码、Cookie、Token、订阅链接、私人域名等。

## 规则索引

| 规则 | 用途 | 说明文档 | 导入链接 |
| --- | --- | --- | --- |
| 豆瓣去广告 | 拦截豆瓣开屏广告接口、信息流广告图片、广告计数域名和第三方广告 SDK | [docs/Douban-adblock.md](docs/Douban-adblock.md) | [Douban-adblock.sgmodule](https://raw.githubusercontent.com/xcm912/muse-shadowrocket/main/modules/Douban-adblock.sgmodule) |
| YouTube 去广告 | 拦截 YouTube App 与网页版贴片广告、信息流广告和广告统计（需 MITM，核心脚本引用 Maasea 维护的 youtube.response.js） | [docs/YouTube-adblock.md](docs/YouTube-adblock.md) | [YouTube-adblock.sgmodule](https://raw.githubusercontent.com/xcm912/muse-shadowrocket/main/modules/YouTube-adblock.sgmodule) |
| 去广告 Lite（重写版）【懒人规则·置顶】 | 圈X懒人配置同款去广告重写，官方五客户端版，纯 URL 重写无脚本（需 MITM） | [docs/AdvertisingLite.md](docs/AdvertisingLite.md) | [一键导入页面](https://xcm912.github.io/muse-shadowrocket/) |
| 精选收录（yfamily） | 从 yfamilys.com 精选 15 条常用去广告和工具类，Shadowrocket / Loon / Quantumult X / Surge / Stash 五客户端版本配齐，索引收录、文件指向原站 | [docs/curated-yfamily.md](docs/curated-yfamily.md) | [一键导入页面](https://xcm912.github.io/muse-shadowrocket/) |
| mingforge 分流精选 | 从 mingforge.github.io（Ordiluna/ios-rules）精选 12 条分流：去广告域名集、国内/局域网直连、劫持/隐私拦截、全球媒体/AI/Telegram/Netflix/YouTube/GitHub/开发者代理，五客户端一键导入，上游每日更新 | [docs/mingforge.md](docs/mingforge.md) | [一键导入页面](https://rules.aluckymickey.eu.org/) |

## 怎么导入小火箭

1. 复制上表里规则的导入链接（raw 链接）。
2. 打开小火箭 →「配置」→「模块」→ 右上角「+」→ 粘贴链接 → 下载。
3. 启用该模块。
4. 如果规则说明里写了需要 MITM（HTTPS 解密）：在小火箭配置里开启 HTTPS 解密，生成并安装证书，再到 iOS「设置 → 通用 → 关于本机 → 证书信任设置」里开启对该证书的完全信任。没有这一步，URL 重写对 https 请求不生效。
5. 全局路由建议使用「配置」模式，重写类规则才稳定生效。

模块文件头部的 `#!url=` 指向本仓库的 raw 链接，小火箭里可以对模块检查更新，仓库里改了规则后手机上更新一下即可。

## 仓库结构

```text
index.html GitHub Pages 一键导入页面（https://xcm912.github.io/muse-shadowrocket/）
modules/   小火箭模块文件（.sgmodule），可直接用 raw 链接导入
docs/      每条规则的说明文档，与 modules 里的文件同名
README.md  本文件：规则索引和维护约定
```

## 维护约定

- 页面一键导入链接中，GitHub 链接（raw.githubusercontent.com / github.com）自动加代理前缀 `https://445569.pages.dev/`，其他站点链接不加；本仓库模块头部 `#!url=` 同样走该代理，方便国内网络更新。（写新规则时遵守）

1. 新规则放 `modules/<规则名>.sgmodule`，同时写 `docs/<规则名>.md` 说明，在本 README 的规则索引表里加一行，并在 `index.html` 的 `RULES` 数组里加一条（名称、文件名、简介、标签、是否需 MITM、更新日期、搜索关键词），这样一键导入页面会自动展示新规则。改规则时同步更新页面上的日期。
2. 说明文档必须写清：
   - 这条规则是干什么的、针对哪个 App / 网站；
   - 来源（自己抓包写的，还是从 Loon / Surge 等转换的，附原始链接）；
   - 每一条规则逐条解释：拦的是什么域名 / 接口、为什么拦；
   - 是否需要 MITM、需要解密哪些域名；
   - 导入链接和生效条件；
   - 注意事项和副作用（例如拦的是通用广告 SDK 域名，会影响其他 App）；
   - 更新日期和验证情况（在哪验证过、是否在 Jason 手机上实测过）。
   模板见 [docs/TEMPLATE.md](docs/TEMPLATE.md)。
3. 模块文件头部写全 `#!name=`、`#!desc=`、`#!author=`、`#!date=`、`#!url=`（指向本仓库 raw 链接，方便小火箭更新）。
4. `[MITM]` 段的 `hostname` 必须加 `%APPEND%`，否则会覆盖配置里其他模块的解密域名。
5. 改规则时同步更新说明文档和 `#!date=`，提交信息写清改了什么。
6. 公开仓库红线：不放任何私人凭据、订阅链接、Cookie、Token。
