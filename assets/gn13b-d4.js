/* GN13B 标签、分类与展开器 */
var GN13B_TAGS=["retro","renwen","food","modern","street","ancient-chinese","work","culture","craft","festival","feiyi","shougongyi","jieqing","minsu","snow","nature","ocean","rural","sports","difang","chuantong","desert","silk-road","animal","dance","music","family","minzu","shijing","school","grassland","wabi-sabi","xiyu","hakka","minnan","huizhou","jinshang","shanbei","chuanxi","dianxi","liaojin","xixia","nanzhao","dali","tubo","uyghur","loulan","qiuci","dangxiang","xianbei","xiongnu","nuzhen","qidan","city","tech","northwest","southwest","northeast","jiangnan","plateau","island","border","winter","neon","ritual","sci-fi","chinese-modern"];
var GN13B_CATS=[["fashion-portrait", "时尚人像"],["product-commercial", "产品商业"],["cinematic-story", "电影感 / 剧情"],["selfie-vlog", "自拍 / Vlog"],["dance", "舞蹈"],["asmr", "ASMR"],["sports", "体育、赛车"],["period-historical", "古风 / 历史"],["documentary-landscape", "纪实 / 风光"]];
var GN13B_ROWS=[];

/* GN13B 渐进展开：行数据分块到达后由主脚本分批展开（展开逻辑与编码端逐字对应） */
var GN13B_LOADER = (function(){
  var expanded = 0, complete = false, chunkIdx = 0, cache = null, pos = 0;
  function ensure(){
    while (cache === null || pos >= cache.length){
      if (chunkIdx >= GN13B_ROWS.length) return false;
      cache = GN13B_ROWS[chunkIdx].split(";");
      chunkIdx++; pos = 0;
    }
    return true;
  }
  function n(s){ return parseInt(s, 36); }
  function expandOne(){
    var j, f = cache[pos].split("|"); pos++;
    var h = f[0].split("."), tz = "";
    for (j = 0; j < h.length; j++){ if (j) tz += "·"; tz += GN13B_TZPARTS[n(h[j])]; }
    var tg = f[2] === "" ? [] : f[2].split(".");
    for (j = 0; j < tg.length; j++) tg[j] = GN13B_TAGS[n(tg[j])];
    var sg = f[3], text = "";
    for (j = 0; j + 3 <= sg.length; j += 3) text += GN13B_FRAGS[n(sg.substr(j, 3))];
    var cat = GN13B_CATS[n(f[1].charAt(0))];
    PROMPTS.push({
      id: "GN" + (20999241 + expanded), tz: tz, te: "", cat: cat[0], catz: cat[1],
      au: "Muse 组合生成", au_url: null, url: null, date: "2026-12-04",
      sec: 10, asp: f[1].charAt(1) === "1" ? "16:9" : "9:16", ref: false, lang: "Chinese",
      text: text, chars: text.length, tags: tg
    });
    expanded++;
  }
  return {
    total: 1000000,
    loaded: function(){ return expanded; },
    done: function(){ return complete && expanded >= 1000000; },
    setComplete: function(){ complete = true; },
    expandBatch: function(limit){
      var end = expanded + limit;
      while (expanded < end && ensure()) expandOne();
      return expanded;
    }
  };
})();
