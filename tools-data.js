/**
 * 东哥养老金工具箱 - 工具数据
 * online: true  = 线上可直接运行（部署后可用）
 * online: false = 仅本地桌面端可访问（file:// 链接）
 */
const TOOLS_DATA = {
  siteTitle: "东哥 · 养老金工具箱",
  siteSubtitle: "规划 · 投资 · 保险 · 被动收入",
  heroTitle: "养老金规划工具箱",
  heroDesc: "把你跟养老规划相关的计算器、分析工具、参考资料全部汇聚一处，随手取用。",

  categories: [
    {
      id: "pension",
      name: "📊 养老规划",
      description: "养老金测算、退休方案、缺口分析",
      tools: [
        { name: "养老金缺口测算", path: "tools/external/pension-gap.html", desc: "D1 · 算你的养老缺口到底多大", online: true },
        { name: "退休缺口计算器", path: "tools/external/retirement_gap_calculator.html", desc: "详细计算退休金缺口", online: true },
        { name: "退休方案编辑器", path: "tools/退休方案编辑器.html", desc: "DIY 你的专属退休方案", online: true },
        { name: "退休综合方案 200万", path: "tools/退休综合方案_200万.html", desc: "200万养老金分配方案总览", online: true },
        { name: "40岁300万养老方案卡", path: "tools/40岁300万养老方案卡.html", desc: "40岁 · 300万养老金方案速览卡", online: true },
        { name: "退休计划", path: "tools/external/retirement-plan.html", desc: "退休规划综合计划工具", online: true },
        { name: "养老规划咨询", path: "tools/external/养老规划咨询.html", desc: "专业的 1对1 养老规划咨询页面", online: true },
      ]
    },
    {
      id: "finance",
      name: "🧮 理财计算器",
      description: "核心理财计算与财务健康诊断",
      tools: [
        { name: "应急基金计算器", path: "tools/emergency-fund.html", desc: "D2 · 算出你的"防弹衣"需要多厚", online: true },
        { name: "个税退税自查清单", path: "tools/tax-checklist.html", desc: "D3 · 每年申报前过一遍，多退几千", online: true },
        { name: "家庭理财规划系统", path: "tools/external/family-financial-planner.html", desc: "全面的家庭财务诊断与规划工具", online: true },
        { name: "教育金缺口测算", path: "tools/external/education-gap.html", desc: "子女教育金需求测算", online: true },
        { name: "财务规划器", path: "tools/external/financial_planner.html", desc: "综合财务规划工具", online: true },
        { name: "保障缺口计算器", path: "tools/external/protection_gap_calculator.html", desc: "保险保障缺口量化分析", online: true },
        { name: "家庭财务安全网", path: "tools/external/financial-safety-net.html", desc: "财务健康度自检清单", online: true },
        { name: "家庭风险评估", path: "tools/external/family_risk_assessment.html", desc: "家庭风险承受能力综合评估", online: true },
        { name: "支出追踪器", path: "tools/external/expense_tracker.html", desc: "个人消费记录与追踪分析", online: true },
      ]
    },
    {
      id: "insurance",
      name: "🛡️ 保险方案",
      description: "保障配置、年金险、传承规划",
      tools: [
        { name: "保险配置100问", path: "tools/insurance-101.html", desc: "D4 · 买保险前先过一遍，不踩坑", online: true },
        { name: "传承规划检查清单", path: "tools/estate-planning.html", desc: "D11 · 越早规划越简单", online: true },
        { name: "太保年金计划书", path: "tools/external/太保鑫相伴年金计划书.html", desc: "太保鑫相伴年金保险计划书", online: true },
        { name: "房产抵押套利分析", path: "tools/external/房产抵押套利分析 - 太保新相伴.html", desc: "房产抵押+太保年金套利方案分析", online: true },
      ]
    },
    {
      id: "investment",
      name: "📈 投资工具",
      description: "基金定投、REITs、资产配置",
      tools: [
        { name: "基金分层定投计算器", path: "tools/external/dca-calculator.html", desc: "D6 · 智能定投策略计算与回测", online: true },
        { name: "DCA 定投助手", path: "tools/external/dca_assistant.html", desc: "定投策略辅助分析工具", online: true },
        { name: "定投策略（分批锁定）", path: "tools/定投策略--定期投定期分仓锁定.html", desc: "定期投 + 定期分仓锁定策略", online: true },
        { name: "定投回测", path: "tools/external/drip-backtest.html", desc: "历史数据回测定投策略表现", online: true },
        { name: "资产仪表盘", path: "tools/external/asset-dashboard.html", desc: "个人资产全景仪表盘", online: true },
        { name: "相关性矩阵", path: "tools/external/correlation-matrix.html", desc: "资产间相关性分析矩阵", online: true },
        { name: "买房 vs REITs 对比", path: "tools/reit-vs-rental.html", desc: "D7 · 两种"收租"方式的真实回报对比", online: true },
        { name: "马科维茨优化器", path: "tools/external/markowitz_optimizer_v2.html", desc: "资产配置组合优化 (MVO)", online: true },
        { name: "央行资产配置参考", path: "tools/external/asset-allocation-ref.html", desc: "大类资产配置比例参考", online: true },
        { name: "房地产追踪", path: "tools/external/housing-tracker.html", desc: "房地产市场数据面板", online: true },
      ]
    },
    {
      id: "passive-income",
      name: "🍃 被动收入 & 自我探索",
      description: "找到方向、防坑、被动收入汇总",
      tools: [
        { name: "如何找到想做的事", path: "tools/external/find-your-purpose.html", desc: "D8 · 探索方向，找到小生意起点", online: true },
        { name: "答案书 · 找到真正想做的事", path: "tools/external/答案书-找到想做的事.html", desc: "互动式问答，帮你厘清内心真正想做的事", online: true },
        { name: "防骗助手", path: "tools/external/fraud_assistant.html", desc: "D9 · 识别骗局，守住你的钱", online: true },
        { name: "被动收入汇总表", path: "tools/passive-income.html", desc: "汇总你的所有被动收入来源", online: true },
        { name: "人生目标实现路径", path: "tools/external/life-goals.html", desc: "目标分解与路径规划工具", online: true },
      ]
    },
    {
      id: "courses",
      name: "📚 理财课程 & 知识库",
      description: "系统化的财商教育和参考资料",
      tools: [
        { name: "现金流课程", path: "tools/external/现金流课程.html", desc: "现金流管理完整课程", online: true },
        { name: "保险课程", path: "tools/external/保险课程.html", desc: "保险配置系统课程", online: true },
        { name: "学习课程", path: "tools/external/学习课程.html", desc: "理财入门系统学习课程", online: true },
        { name: "亲子理财课程", path: "tools/external/亲子理财课程.html", desc: "给孩子和家庭的理财课", online: true },
        { name: "青少年理财课程", path: "tools/external/青少年理财课程.html", desc: "青少年财商教育课程", online: true },
        { name: "基金100问", path: "tools/external/基金100问.html", desc: "基金投资常见 100 问", online: true },
        { name: "保险100问电子书", path: "tools/external/保险100问.html", desc: "保险配置 100 问电子书", online: true },
        { name: "信托问答电子书", path: "tools/external/信托问答.html", desc: "家族信托常见问题问答", online: true },
      ]
    },
    {
      id: "business",
      name: "🏛️ 商业资料",
      description: "本地资料快捷入口（仅桌面端可用）",
      tools: [
        { name: "商业模型", path: "file:///Users/chongyang/Desktop/养老金规划/商业模型", desc: "12天速通营 / 内容引擎 / 转化漏斗", online: false },
        { name: "HK产品线", path: "file:///Users/chongyang/Desktop/hk 产品线", desc: "香港保险产品线资料", online: false },
        { name: "退休方案200w", path: "file:///Users/chongyang/Desktop/退休方案200w", desc: "200万退休规划方案", online: false },
        { name: "2026保险推荐", path: "file:///Users/chongyang/Desktop/2026保险推荐", desc: "年度保险产品推荐合集", online: false },
        { name: "内容生产系统", path: "file:///Users/chongyang/Desktop/养老金规划/内容生产系统", desc: "内容生产流程管理", online: false },
        { name: "引流产品清单", path: "file:///Users/chongyang/Desktop/养老金规划/引流产品完整清单.md", desc: "引流产品清单", online: false },
        { name: "b站分享素材", path: "file:///Users/chongyang/Desktop/b站基金和保险的分享", desc: "基金保险科普内容素材", online: false },
      ]
    },
  ],

  /** 计算所有在线工具总数 */
  get onlineCount() {
    let count = 0;
    for (const cat of this.categories) {
      for (const tool of cat.tools) {
        if (tool.online !== false) count++;
      }
    }
    return count;
  },

  /** 获取所有工具（平铺） */
  get allTools() {
    const all = [];
    for (const cat of this.categories) {
      for (const tool of cat.tools) {
        all.push({ ...tool, category: cat.id, categoryName: cat.name });
      }
    }
    return all;
  }
};
