// 站点内容地图 — 分区、标签与搜索
const siteContent = {
  site: "https://zhcn-portal-aoke.com",
  locale: "zh-CN",
  sections: [
    {
      id: "home",
      title: "首页",
      keywords: ["澳客", "门户首页", "最新资讯"],
      entries: [
        { label: "欢迎页", path: "/", tags: ["澳客", "欢迎"] },
        { label: "热点推荐", path: "/hot", tags: ["热点", "推荐", "澳客"] }
      ]
    },
    {
      id: "news",
      title: "新闻中心",
      keywords: ["澳客新闻", "动态", "报道"],
      entries: [
        { label: "本地新闻", path: "/news/local", tags: ["本地", "澳客", "新闻"] },
        { label: "国际视野", path: "/news/global", tags: ["国际", "视野"] }
      ]
    },
    {
      id: "services",
      title: "服务",
      keywords: ["澳客服务", "支持", "帮助"],
      entries: [
        { label: "在线客服", path: "/services/support", tags: ["客服", "帮助", "澳客"] },
        { label: "常见问题", path: "/services/faq", tags: ["FAQ", "问题"] }
      ]
    }
  ]
};

// 根据关键词搜索匹配的分区与条目
function searchContent(query) {
  if (!query || typeof query !== "string") return [];
  const q = query.toLowerCase().trim();
  const results = [];
  siteContent.sections.forEach(section => {
    const sectionMatch = section.keywords.some(k => k.toLowerCase().includes(q));
    const matchedEntries = section.entries.filter(entry =>
      entry.tags.some(t => t.toLowerCase().includes(q)) ||
      entry.label.toLowerCase().includes(q)
    );
    if (sectionMatch || matchedEntries.length > 0) {
      results.push({
        sectionId: section.id,
        sectionTitle: section.title,
        matchedEntries: matchedEntries.length ? matchedEntries : section.entries
      });
    }
  });
  return results;
}

// 示例搜索测试
const testQueries = ["澳客", "新闻", "帮助", "国际"];
testQueries.forEach(q => {
  console.log(`搜索: "${q}" →`, searchContent(q).map(r => r.sectionTitle));
});

// 导出以便在浏览器或 Node 中复用
if (typeof module !== "undefined" && module.exports) {
  module.exports = { siteContent, searchContent };
}