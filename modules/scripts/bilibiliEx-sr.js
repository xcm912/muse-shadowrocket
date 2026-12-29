// bilibiliEx 小火箭适配层：把 Surge 版 Map Local 与 Body Rewrite(jq) 等价实现为脚本
// 上游 nekosayax/bilibiliEx (AGPL-3.0)，本文件仅做客户端语法适配
const url = $request.url;
function doneJson(obj) { $done({ response: { status: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify(obj) } }); }
if (/\/bilibili\.app\.interface\.v1\.Teenagers\/ModeStatus$/.test(url) || /\/bilibili\.app\.viewunite\.v1\.View\/PlayPause$/.test(url)) {
  $done({ response: { status: 200, headers: { "Content-Type": "application/grpc", "Content-Length": "5", "grpc-status": "0" }, body: "\x00\x00\x00\x00\x00" } });
} else if (/\/x\/vip\/ads\/materials\?/.test(url)) {
  doneJson({ code: -404, message: "-404", ttl: 1, data: null });
} else if (/\/x\/v2\/splash\/list\?/.test(url)) {
  doneJson({ code: 0, message: "OK", ttl: 1, data: { max_time: 0, min_interval: 31536000, pull_interval: 31536000, keep_ids: [], show: [], list: [{}], splash_request_id: "" } });
} else if (/\/twirp\/comic\.v\d\.Comic\/(Flash|ListFlash)/.test(url) || /get_shopping_info\?/.test(url)) {
  doneJson({});
} else if (/\/pgc\/activity\/deliver\/material\/receive\?/.test(url)) {
  doneJson({ code: 0, data: { closeType: "close_win", container: [], showTime: "" }, message: "success" });
} else {
  // 以下为响应改写（原 Body Rewrite jq）
  let body; try { body = JSON.parse($response.body); } catch (e) { $done({}); }
  if (body && typeof body === "object") {
    if (/\/x\/v2\/splash\//.test(url) && body.data && typeof body.data === "object") {
      const d = body.data;
      if ("account" in d) d.account = null;
      if ("event_list" in d) d.event_list = [];
      if ("preload" in d) d.preload = null;
      if ("show" in d) d.show = null;
      if ("max_time" in d) d.max_time = 0;
      if ("min_interval" in d) d.min_interval = 31536000;
      if ("pull_interval" in d) d.pull_interval = 31536000;
      if (Array.isArray(d.list) && /brand\/list/.test(url)) d.list = [];
    } else if (/top\/feed\/rcmd/.test(url) && body.data && Array.isArray(body.data.item)) {
      body.data.item = body.data.item.filter(i => !(i && typeof i === "object" && i.goto === "ad"));
    } else if (/\/pgc\/page\//.test(url) && body.result && Array.isArray(body.result.modules)) {
      body.result.modules = body.result.modules.map(m => {
        if (m && typeof m === "object" && typeof m.style === "string" && Array.isArray(m.items)) {
          if (m.style.startsWith("banner")) m.items = m.items.filter(i => i && typeof i.link === "string" && i.link.includes("play"));
          else if (m.style.startsWith("function")) m.items = m.items.filter(i => i && typeof i.blink === "string" && i.blink.startsWith("bilibili"));
          else if ([241,1283,1284,1441].includes(m.module_id) || m.style.startsWith("tip")) m.items = [];
        } return m;
      });
    } else if (/getInfoByRoom/.test(url) && body.data && typeof body.data === "object") {
      const d = body.data;
      ["activity_banner_info","big_card_info","function_card","progress_for_widget","shopping_info"].forEach(k => { if (k in d) d[k] = null; });
      if (d.new_tab_info && typeof d.new_tab_info === "object") {
        if (Array.isArray(d.new_tab_info.outer_list)) d.new_tab_info.outer_list = d.new_tab_info.outer_list.filter(i => !(i && i.biz_id === 33));
        if (Array.isArray(d.new_tab_info.candidate_list)) d.new_tab_info.candidate_list = d.new_tab_info.candidate_list.filter(i => !(i && [33,36,162,186].includes(i.biz_id)));
        if (Array.isArray(d.new_tab_info.v2_outer_list)) d.new_tab_info.v2_outer_list = d.new_tab_info.v2_outer_list.map(i => { if (i && Array.isArray(i.indices)) i.indices = i.indices.filter(x => ![33,36,162,186].includes(x)); return i; });
      }
    } else if (/getInfoByUser/.test(url) && body.data && typeof body.data === "object") {
      ["play_together_info","play_together_info_v2","function_card"].forEach(k => { if (k in body.data) body.data[k] = null; });
    } else if (/\/x\/v2\/feed\/index/.test(url) && body.data && Array.isArray(body.data.items)) {
      body.data.items = body.data.items.filter(i => i && typeof i === "object"
        && !(typeof i.card_type === "string" && i.card_type.startsWith("cm_"))
        && !(typeof i.card_goto === "string" && i.card_goto.startsWith("ad_"))
        && i.goto !== "ad" && i.is_ad !== true && i.is_ad !== 1 && i.is_ad !== "1"
        && !["vertical_ad_av","vertical_ad_picture","vertical_ad_live","vertical_pgc"].includes(i.card_goto));
    } else if (/\/room\/recList/.test(url) && body.data && Array.isArray(body.data.list)) {
      const exp = v => v === true || v === 1 || v === "1";
      body.data.list = body.data.list.filter(i => {
        if (!i || typeof i !== "object") return true;
        const t = i.ad_transparent_content;
        const has = typeof t === "string" ? /\S/.test(t) : (t && typeof t === "object") ? Object.keys(t).length > 0 : t === true || (typeof t === "number" && t !== 0);
        return !(exp(i.is_ad) || exp(i.show_ad_icon) || has);
      });
    }
  }
  $done({ body: JSON.stringify(body) });
}
