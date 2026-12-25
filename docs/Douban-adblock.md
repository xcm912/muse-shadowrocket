# 豆瓣去广告（Douban-adblock）

## 这是什么

小火箭（Shadowrocket）模块，拦截豆瓣 App 的广告：开屏广告、信息流广告图片、广告计数上报，以及豆瓣接入的第三方广告 SDK（穿山甲、优量汇）。

- 模块文件：[`modules/Douban-adblock.sgmodule`](../modules/Douban-adblock.sgmodule)
- 导入链接：https://raw.githubusercontent.com/xcm912/muse-shadowrocket/main/modules/Douban-adblock.sgmodule
- 来源：由 Loon 插件转换而来，原版为 eulac-dev/Proxy 仓库的 `Loon/Plugin/Douban-adblock.lpx`（作者 Muse，2026-12-25，基于抓包实测）。2026-12-25 由 Lucky 转换为小火箭 `.sgmodule` 格式。
- 需要 MITM：是（解密 `api.douban.com`、`img*.doubanio.com`），否则两条 URL 重写不生效，只剩域名拦截。

## 怎么导入

1. 小火箭 →「配置」→「模块」→ 右上角「+」→ 粘贴上面的导入链接 → 下载并启用。
2. 开启 HTTPS 解密并安装、信任证书（见仓库 README 的导入说明）。
3. 全局路由用「配置」模式。
4. 清除豆瓣缓存或重装豆瓣 App，缓存里的开屏广告素材才会消失。

## 每条规则的说明

### [Rule] 域名拦截（REJECT）

| 规则 | 拦的是什么 |
| --- | --- |
| `DOMAIN-SUFFIX,erebor.douban.com,REJECT` | 豆瓣自己的广告计数 / 上报域名（抓包实测 `erebor.douban.com/win/` 及多次计数请求） |
| `DOMAIN-SUFFIX,pangolin-sdk-toutiao.com,REJECT` | 穿山甲广告 SDK（字节跳动） |
| `DOMAIN-SUFFIX,pangolin-sdk-toutiao1.com,REJECT` | 穿山甲广告 SDK 备用域名 |
| `DOMAIN-SUFFIX,pangolin-sdk-toutiao-b.com,REJECT` | 穿山甲广告 SDK 备用域名 |
| `DOMAIN-SUFFIX,pglstatp-toutiao.com,REJECT` | 穿山甲广告统计上报 |
| `DOMAIN-SUFFIX,gdt.qq.com,REJECT` | 优量汇广告 SDK（腾讯） |
| `DOMAIN,sdk.e.qq.com,REJECT` | 优量汇 SDK 接口 |
| `DOMAIN,sdkquic.e.qq.com,REJECT` | 优量汇 SDK 的 QUIC 接口 |
| `DOMAIN-SUFFIX,ugdtimg.com,REJECT` | 优量汇广告图片域名 |

### [URL Rewrite] 接口 / 图片拦截（需 MITM）

| 规则 | 拦的是什么 |
| --- | --- |
| `^https?://api\.douban\.com/v\d+/app_ads/ - reject-dict` | 豆瓣开屏广告接口（抓包实测 `api.douban.com/v2/app_ads/splash_*`，含预加载、竞价、展示、统计）。返回空 JSON `{}`，App 拿到空数据就不展示开屏广告，也不会因为请求失败而卡住或重试 |
| `^https?://img\d+\.doubanio\.com/view/dale-online/dale_ad/ - reject` | 信息流广告图片（抓包实测 `img*.doubanio.com/view/dale-online/dale_ad/`）。返回 404，广告图加载不出来。注意只拦 `dale_ad` 广告图路径，正常海报图（`view/photo/...`）不受影响 |

### [MITM] 解密域名

```text
hostname = %APPEND% api.douban.com, img*.doubanio.com
```

只解密上面两条重写需要看的两个域名。`%APPEND%` 表示追加到现有解密列表，不覆盖其他模块的域名。

## 从 Loon 版转换时改了什么

- `[Rule]` 域名规则原样保留（去掉逗号后的空格）。
- Loon 的 `[Rewrite]` DSL `request if ${url} ~= /正则/i then reject_dict(200)` 改为小火箭 `[URL Rewrite]` 的 `正则 - reject-dict`；`reject(404)` 改为 `正则 - reject`。
- `[MITM]` 的 `hostname` 加上 `%APPEND%`（小火箭模块必须加，否则覆盖其他模块的解密域名）。
- 头部增加 `#!url=` 指向本仓库 raw 链接，方便小火箭检查更新。

## 注意事项

- 穿山甲、优量汇那几条是**通用广告 SDK 域名**，不只豆瓣，其他 App 里的同类广告也会一起被拦。好处是全机去广告，副作用是个别靠看广告解锁 / 领奖励的功能可能用不了。如果只想拦豆瓣、放行其他 App，需要把这几条删掉，只保留豆瓣自己的域名和两条重写。
- 开屏广告有缓存：装好模块后如果开屏还在，先清豆瓣缓存或重装豆瓣。
- 豆瓣改版后广告接口路径可能变化，规则失效时重新抓包更新正则。

## 验证情况

- 2026-12-25 转换时已本地验证两条重写正则：能命中开屏广告接口和广告图路径，且不误伤正常影片接口和海报图地址。
- Jason 手机小火箭实测：待确认。
