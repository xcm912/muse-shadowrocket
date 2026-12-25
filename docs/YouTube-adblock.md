# YouTube 去广告（YouTube-adblock）

## 这是什么

小火箭（Shadowrocket）模块，拦截 YouTube App 和网页版的贴片广告（片头 / 中插）、信息流广告和广告统计上报。

- 模块文件：[`modules/YouTube-adblock.sgmodule`](../modules/YouTube-adblock.sgmodule)
- 导入链接：https://raw.githubusercontent.com/xcm912/muse-shadowrocket/main/modules/YouTube-adblock.sgmodule
- 来源：2026-12-25 由 Lucky 编写。**核心的接口响应处理脚本不是自写的**，引用的是 Maasea 长期维护的脚本（`Maasea/sgmodule` 仓库的 `Script/Youtube/youtube.response.js` 和 `youtube.request.js`），原因见下。域名拦截、URL 重写和 UDP 规则参考了社区 YouTube 去广告模块的通行做法（如 DivineEngine、app2smile、Maasea 等作者的模块）。
- 需要 MITM：是（解密 `*.googlevideo.com`、`www.youtube.com`、`s.youtube.com`、`youtubei.googleapis.com`；`redirector*.googlevideo.com` 除外）。没有 MITM，这条规则基本不起作用。

### 为什么必须用脚本、还得引用别人的脚本

YouTube App 的广告和正片数据是从同一个接口 `youtubei.googleapis.com` 一起下发的，按域名拦会把视频一起拦掉。只能用 MITM 解开这个接口的 HTTPS，再用脚本把响应里的广告数据删掉。

而且 YouTube App 的接口响应是**二进制 protobuf 格式**，不是 JSON，普通脚本处理不了。Maasea 的脚本专门处理这种二进制响应（模块里 `binary-body-mode=1`），并且随 YouTube 改版持续更新。自己从零写一个等价脚本不现实，所以本模块直接引用他的脚本地址，小火箭每次运行都会从 GitHub 拉取最新版。

这也意味着：**脚本能看到解密后的 YouTube 接口数据**。这是所有 YouTube 去广告模块的共同前提。Maasea 的脚本是公开仓库、社区广泛使用的，但是否信任由 Jason 自己决定；不信任就不要装这条规则（或只保留域名拦截部分，效果会差很多）。

## 怎么导入

1. 小火箭 →「配置」→「模块」→ 右上角「+」→ 粘贴上面的导入链接 → 下载并启用。
2. 开启 HTTPS 解密并安装、信任证书（见仓库 README 的导入说明）。
3. 全局路由用「配置」模式。
4. **彻底关掉 YouTube App（上滑杀掉）再重新打开**，让它重新拉接口数据。

## 每条规则的说明

### [Rule] 域名 / 协议拦截

| 规则 | 说明 |
| --- | --- |
| `AND,((DOMAIN-SUFFIX,googlevideo.com),(PROTOCOL,UDP)),REJECT` | 拒绝视频流域名的 UDP/QUIC 流量，强制走 TCP 的 HTTPS。QUIC 流量小火箭解密不了，不拦的话请求会绕过 MITM 和脚本，广告删不掉。只拦这一个域名，不影响其他 UDP |
| `AND,((DOMAIN,youtubei.googleapis.com),(PROTOCOL,UDP)),REJECT` | 同上，针对 YouTube 接口域名 |
| `DOMAIN-SUFFIX,ads.youtube.com,REJECT` | YouTube 广告域名 |
| `DOMAIN-SUFFIX,googleads.g.doubleclick.net,REJECT` | Google 广告投放（DoubleClick），网页版贴片/横幅广告走这里 |
| `DOMAIN-SUFFIX,pagead2.googlesyndication.com,REJECT` | Google AdSense 广告素材域名 |
| `DOMAIN-SUFFIX,www.googleadservices.com,REJECT` | Google 广告服务域名 |
| `DOMAIN,adservice.google.com,REJECT` | Google 广告服务接口 |

### [URL Rewrite] 广告请求拦截（需 MITM）

| 规则 | 说明 |
| --- | --- |
| `^https?:\/\/[\w-]+\.googlevideo\.com\/initplayback.+&oad - reject-img` | 视频流初始化请求里带 `oad`（on-demand ad，按需广告）参数的，返回一张空图片拒绝掉 |
| `^https?:\/\/[\w-]+\.googlevideo\.com\/(?!(dclk_video_ads\|videoplayback\?)).+&oad - reject-200` | 其他带 `oad` 参数的视频流广告请求返回空 200。特意排除 `videoplayback?` 正片播放请求和 `dclk_video_ads`，避免误伤正片 |
| `(^https?:\/\/[\w-]+\.googlevideo\.com\/(?!dclk_video_ads).+?)&ctier=L(&.+?),ctier,(.+) $1$2$3 302` | 去掉视频流请求里的 `ctier=L` 广告层级参数，302 跳到去掉参数的地址 |
| `^https?:\/\/(www\|s)\.youtube\.com\/api\/stats\/ads - reject-200` | 广告播放统计上报 |
| `^https?:\/\/(www\|s)\.youtube\.com\/(pagead\|ptracking) - reject-200` | 页面广告与广告追踪上报 |
| `^https?:\/\/s\.youtube\.com\/api\/stats\/qoe\?adcontext - reject-200` | 带广告上下文的播放质量统计上报 |
| `^https?:\/\/(www\|s)\.youtube\.com\/get_midroll_info - reject-200` | 中插广告信息接口（视频中间插播广告的排期从这里拿） |

### [Script] 接口响应处理（需 MITM，核心部分）

| 规则 | 说明 |
| --- | --- |
| `youtube.response`（http-response，匹配 `youtubei.googleapis.com/youtubei/v1/` 下的 `browse`、`next`、`player`、`search`、`reel/reel_watch_sequence`、`guide`、`account/get_setting`、`get_watch`、`log_event`、`config`） | 处理首页、搜索、播放页、Shorts 等接口的响应，把广告数据从二进制响应里删掉。这是去广告真正起作用的部分。参数固定为只去广告：`captionLang:off`（不开字幕翻译）、`blockUpload/blockImmersive/blockShorts:false`（不屏蔽上传、选段、Shorts 按钮）、`debug:false` |
| `youtube.request.init`（http-request，匹配 `*.googlevideo.com/initplayback` 带 `ack` 参数的请求） | 处理视频流初始化请求，与广告插入时机相关 |
| `youtube.request.log_event`（http-request，匹配 `youtubei/v1/log_event`） | 处理日志事件请求（广告曝光日志等） |

脚本地址（Maasea 维护，小火箭运行时从 GitHub 拉取）：

- https://raw.githubusercontent.com/Maasea/sgmodule/master/Script/Youtube/youtube.response.js
- https://raw.githubusercontent.com/Maasea/sgmodule/master/Script/Youtube/youtube.request.js

### [MITM] 解密域名

```text
hostname = %APPEND% -redirector*.googlevideo.com, *.googlevideo.com, www.youtube.com, s.youtube.com, youtubei.googleapis.com
```

- `youtubei.googleapis.com`：接口响应脚本需要。
- `*.googlevideo.com`：视频流广告请求重写和 initplayback 脚本需要。`redirector*.googlevideo.com` 是调度域名，用 `-` 前缀排除、不解密。
- `www.youtube.com`、`s.youtube.com`：网页版广告统计等重写需要。
- `%APPEND%` 表示追加到现有解密列表，不覆盖其他模块的域名。

## 注意事项

- **效果不保证 100%**：YouTube 经常改接口和广告下发方式，脚本需要跟着更新。Maasea 的脚本更新后本模块自动用上新版；如果某天广告又出来了，先在小火箭里更新模块、杀掉 YouTube App 重开，再不行就是脚本还没跟上 YouTube 的改版，等作者更新。
- **Google 广告域名是通用的**：`doubleclick`、`googlesyndication` 等几条不只影响 YouTube，其他网站和 App 里的 Google 广告也会一起被拦。个别靠 Google 广告验证的功能（如某些网站的广告拦截检测）可能受影响。
- **UDP 拦截的副作用**：强制 YouTube 走 TCP 后，个别网络环境下视频起播可能稍慢。如果启用后播放明显异常，先停用本模块对比，确认是不是这两条 UDP 规则的问题。
- **解密范围较大**：`*.googlevideo.com` 是视频流域名，MITM 会解密这些连接。只在自己的设备、自己的证书下使用。
- 本模块只去广告，不含画中画、后台播放、解锁 Premium 等功能（那些是同类模块的附加功能，需要的话另加，不要和去广告混在一起，免得以后分不清）。
- 和其他 YouTube 模块不要同时启用（比如 Maasea 的 YouTube Enhance 原版），脚本会重复处理同一批接口，容易出问题。二选一。

## 验证情况

- 2026-12-25 编写时已本地验证全部重写和脚本匹配正则：能命中广告请求、统计上报、youtubei 各接口路径，且不误伤正片 `videoplayback` 请求和评论等无关接口。
- Jason 手机小火箭实测：待确认（重点看贴片广告、首页信息流广告、Shorts 广告是否消失，以及播放是否流畅）。
