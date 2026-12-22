/**
 * 东哥养老金工具箱 - 工具数据
 * online: true  = 线上可直接运行（部署后可用）
 * online: false = 仅本地桌面端可访问（file:// 链接）
 */
const TOOLS_DATA = {
  siteTitle: "东哥 · 养老金工具箱",
  siteSubtitle: "规划 · 投资 · 保险 · 孩子财商",
  heroTitle: "养老金规划工具箱",
  heroDesc: "把你跟养老规划相关的计算器、分析工具、参考资料全部汇聚一处，随手取用。",

  categories: [
    {
      id: "kids",
      name: "🧒 孩子财商",
      description: "《会讲故事的经济学》20 册互动绘本 · 4–10 岁亲子共读",
      tools: [
        { name: "会讲故事的经济学 · 互动绘本馆", path: "tools/kids-econ/index.html", desc: "20 册财商绘本总入口 · 160 关 · 400 条配音 · 点书脊翻开任意一册", online: true },
        { name: "第 1 册 · 果果屋开张啦", path: "tools/kids-econ/guoguowu/index.html", desc: "通关秘籍 · 分工合作 ｜ 象朵朵剥橙子太慢，跳跳烤鱼手忙脚乱。分好工、一起做，六分钟端出两份早餐。", online: true },
        { name: "第 2 册 · 快餐店的秘密", path: "tools/kids-econ/kuaicandian/index.html", desc: "通关秘籍 · 流程改造 ｜ 泼水节过后，一份菜要等好久。把能提前做的事先做好，两分钟就能出一份。", online: true },
        { name: "第 3 册 · 熊猫阿珊开集市", path: "tools/kids-econ/jishi/index.html", desc: "通关秘籍 · 平台模式 ｜ 集市乱哄哄，卖的人急、买的人挤。阿珊搭起平台、定下规矩，两边都方便。", online: true },
        { name: "第 4 册 · 集市里的新成员", path: "tools/kids-econ/jishi4/index.html", desc: "通关秘籍 · 增值服务 ｜ 集市越来越热闹，孩子走散、摊主吃不上饭。添上贴心的服务，大家都安心。", online: true },
        { name: "第 5 册 · 小熊学卖鱼", path: "tools/kids-econ/jishi5/index.html", desc: "通关秘籍 · 沉没成本 ｜ 一车鱼卖不动，熊爸爸舍不得。迪仔想到“免费尝一尝”——别被花掉的钱拖住脚。", online: true },
        { name: "第 6 册 · 航船里的大买卖", path: "tools/kids-econ/jishi6/index.html", desc: "通关秘籍 · 批发贸易 ｜ 村里的甜橙卖不完，盐和花布却买不到。力哥的领航号一次进一大批，两边都方便。", online: true },
        { name: "第 7 册 · 自行车大战", path: "tools/kids-econ/jishi7/index.html", desc: "通关秘籍 · 市场竞争 ｜ 力哥运来新玩意儿，跳跳和西西都装车来卖。比价格、比服务，各走各的路。", online: true },
        { name: "第 8 册 · 大家都爱看报纸", path: "tools/kids-econ/jishi8/index.html", desc: "通关秘籍 · 免费模式 ｜ 村里的消息总传错。跳跳印报纸免费送，看的人多了，广告来付钱。", online: true },
        { name: "第 9 册 · 丽花阿婆的秘方", path: "tools/kids-econ/jishi9/index.html", desc: "通关秘籍 · 品牌建立 ｜ 阿婆的辣酱人人夸。起个名字、贴个标记，好味道从此被记住。", online: true },
        { name: "第 10 册 · 守护甜心橙", path: "tools/kids-econ/jishi10/index.html", desc: "通关秘籍 · 品牌维护 ｜ 甜心橙出了名，有人想以次充好。宁可少卖，也要守住好味道。", online: true },
        { name: "第 11 册 · 长臂猿巧卖新家具", path: "tools/kids-econ/jishi11/index.html", desc: "通关秘籍 · 场景营销 ｜ 手工家具做得慢、卖不动。大山把零件拼成样板间，客人一看就想搬回家。", online: true },
        { name: "第 12 册 · 山羊医生的警告", path: "tools/kids-econ/jishi12/index.html", desc: "通关秘籍 · 病毒式传播 ｜ 感冒一传十、十传百。西西把这句话印在朋友券上，好味道也传遍全岛。", online: true },
        { name: "第 13 册 · 让钱动起来的银行", path: "tools/kids-econ/jishi13/index.html", desc: "通关秘籍 · 流动资金 ｜ 力哥的钱全压在货里，工钱都结不出。让钱流动起来，生意才转得开。", online: true },
        { name: "第 14 册 · 小象噜噜成了消防员", path: "tools/kids-econ/jishi14/index.html", desc: "通关秘籍 · 风险防控 ｜ 阿婆厨房冒了烟。把柴火搬远、备好灭火器、常常演练，把危险挡在前面。", online: true },
        { name: "第 15 册 · 两村一岛水电站", path: "tools/kids-econ/jishi15/index.html", desc: "通关秘籍 · 分布与集中 ｜ 三家各建小水车，电还是不够。集中建一座大电站，再把电送到家家户户。", online: true },
        { name: "第 16 册 · 搁浅的金牛号", path: "tools/kids-econ/jishi16/index.html", desc: "通关秘籍 · 保险学 ｜ 金牛号撞上暗礁，一个人扛不住。大家各出一点，谁出事大家帮。", online: true },
        { name: "第 17 册 · 桃花岛开了大酒店", path: "tools/kids-econ/jishi17/index.html", desc: "通关秘籍 · 连锁经营 ｜ 大酒店住不下，客人排长队。照着样子开分店，招牌一样、规矩一样。", online: true },
        { name: "第 18 册 · 老对手的新商机", path: "tools/kids-econ/jishi18/index.html", desc: "通关秘籍 · 博弈论 ｜ 跳跳和西西互相压价，两败俱伤。先想想对方怎么选，合作才能双赢。", online: true },
        { name: "第 19 册 · 向日葵的启示", path: "tools/kids-econ/jishi19/index.html", desc: "通关秘籍 · 学会创新 ｜ 向日葵追着太阳转，跳跳做出会追光的灯。多观察、敢尝试，失败就改一改。", online: true },
        { name: "第 20 册 · 周末的自助餐", path: "tools/kids-econ/jishi20/index.html", desc: "通关秘籍 · 统计学 ｜ 周末不够、周中剩菜。记一记、数一数、找规律，按数字备菜刚刚好。", online: true },
      ]
    },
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
        { name: "应急基金计算器", path: "tools/emergency-fund.html", desc: "D2 · 算出你的「防弹衣」需要多厚", online: true },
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
        { name: "买房 vs REITs 对比", path: "tools/reit-vs-rental.html", desc: "D7 · 两种「收租」方式的真实回报对比", online: true },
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
