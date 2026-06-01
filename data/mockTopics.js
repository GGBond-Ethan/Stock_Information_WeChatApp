const hotTopics = [
  {
    id: 'topic-ai-compute-001',
    title: '算力产业链景气度持续提升',
    summary: '多地智算中心建设提速，AI训练和推理需求带动服务器、光模块、液冷方向活跃。',
    source: '公开政策与产业资料整理',
    source_url: 'https://www.ndrc.gov.cn/xwdt/',
    published_at: '2026-05-30 09:20',
    category: '算力',
    related_sectors: ['算力', 'AI', '光模块', '液冷'],
    related_stocks: ['中际旭创', '工业富联', '浪潮信息'],
    sentiment: '正面',
    impact_level: '高',
    market: '本地资讯',
    tags: ['政策', '产业趋势', '高影响'],
    interpretation: '若后续有订单或政策细则落地，算力基础设施链条可能继续获得外部关注。'
  },
  {
    id: 'topic-robot-001',
    title: '机器人产业大会临近，产业链预期升温',
    summary: '人形机器人和工业机器人相关发布会密集，外部关注减速器、传感器和执行器环节。',
    source: '行业会议日程整理',
    source_url: 'https://www.ndrc.gov.cn/xxgk/',
    published_at: '2026-05-30 10:10',
    category: '机器人',
    related_sectors: ['机器人', '工业母机', '传感器'],
    related_stocks: ['绿的谐波', '拓普集团', '鸣志电器'],
    sentiment: '正面',
    impact_level: '中',
    market: '本地资讯',
    tags: ['行业大会', '题材轮动'],
    interpretation: '题材热度更依赖新品催化和订单验证，短线波动可能较高。'
  },
  {
    id: 'topic-low-altitude-001',
    title: '低空经济试点继续扩围',
    summary: '地方低空经济规划频繁发布，通航基础设施、无人机运营和空管系统被重点提及。',
    source: '地方公开信息整理',
    source_url: 'https://www.ndrc.gov.cn/xwdt/',
    published_at: '2026-05-30 11:05',
    category: '低空经济',
    related_sectors: ['低空经济', '无人机', '通航'],
    related_stocks: ['中信海直', '宗申动力', '莱斯信息'],
    sentiment: '正面',
    impact_level: '高',
    market: '本地资讯',
    tags: ['政策', '新质生产力'],
    interpretation: '政策预期强，但商业化兑现节奏仍需观察试点城市订单和监管规则。'
  },
  {
    id: 'topic-semiconductor-001',
    title: '半导体国产替代关注度回升',
    summary: '先进封装、存储、设备材料方向受到外部关注，部分企业披露扩产与客户验证进展。',
    source: '公告与产业链调研摘要',
    source_url: 'https://www.sse.com.cn/',
    published_at: '2026-05-29 18:30',
    category: '半导体',
    related_sectors: ['半导体', '先进封装', '存储芯片'],
    related_stocks: ['北方华创', '长电科技', '兆易创新'],
    sentiment: '中性',
    impact_level: '中',
    market: '本地资讯',
    tags: ['国产替代', '科技'],
    interpretation: '板块弹性较高，需结合业绩兑现和海外限制变化判断持续性。'
  },
  {
    id: 'topic-new-energy-001',
    title: '新能源出口链面临贸易扰动',
    summary: '海外贸易政策变化引发外部对光伏、锂电池出口链利润率的讨论。',
    source: '公开新闻摘要',
    source_url: 'https://www.mofcom.gov.cn/',
    published_at: '2026-05-29 15:40',
    category: '新能源',
    related_sectors: ['新能源', '光伏', '锂电池'],
    related_stocks: ['隆基绿能', '阳光电源', '宁德时代'],
    sentiment: '谨慎',
    impact_level: '中',
    market: '本地资讯',
    tags: ['贸易', '出口链'],
    interpretation: '外需预期受扰动，关注企业海外产能布局和价格传导能力。'
  },
  {
    id: 'topic-data-factor-001',
    title: '数据要素政策试点进入落地期',
    summary: '公共数据授权运营、数据活动和可信计算方向继续推进，外部关注平台型企业。',
    source: '政策公开资料整理',
    source_url: 'https://www.ndrc.gov.cn/xxgk/',
    published_at: '2026-05-28 13:25',
    category: '数据要素',
    related_sectors: ['数据要素', '数字经济', '信创'],
    related_stocks: ['人民网', '易华录', '云赛智联'],
    sentiment: '正面',
    impact_level: '低',
    market: '本地资讯',
    tags: ['政策', '数字经济'],
    interpretation: '主题空间明确，但商业模式仍处探索阶段，适合跟踪政策和订单变化。'
  }
]

const categories = ['全部', '算力', 'AI', '机器人', '低空经济', '新能源', '储能', '半导体', '消费电子', '军工', '数据要素', '国企改革', '跨境电商', '光伏', '锂电池', '医药', '传媒游戏']

module.exports = {
  hotTopics,
  categories
}
