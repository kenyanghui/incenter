# AI联合创新中心 · 项目与案例总索引（in.aibay.asia）

面向投资决策与销售团队的公开静态站点，署名：**杨辉老师**。纯静态 HTML + CSS + 原生 JS，零 CDN、零外链、零构建步骤。

- 托管：GitHub Pages（仓库 `kenyanghui/incenter`，独立子域名 `https://in.aibay.asia/` 根路径部署；也可直接双击 `index.html` 本地打开）
- 规范地址：`https://in.aibay.asia/`

## 页面结构（总页面 + 二级页面）

| 层级 | 文件 | 地址 | 内容 |
|---|---|---|---|
| 总页面 | `index.html` | `https://in.aibay.asia/` | 全站索引、目录关键词筛选、站点地图、全站合规口径 |
| 二级页面 | `nongfeng-feasibility.html` | `https://in.aibay.asia/nongfeng-feasibility.html` | 新疆农丰香谷 × AI 联合创新中心项目可行性研究（资产手续、三抓手、财务测算与敏感性、合伙结构、路线图、风险矩阵、尽调清单） |
| 二级页面 | `casebook.html` | `https://in.aibay.asia/casebook.html` | 原「合伙人沟通案例库」完整迁入，6 视图交互、全局搜索、话术一键复制与合规红线保持不变；已加「返回总索引」入口 |

```
site-incenter/
├── index.html                 # 总页面（可索引）
├── nongfeng-feasibility.html  # 二级：农丰香谷项目可行性研究
├── casebook.html              # 二级：原合伙人沟通案例库
├── styles.css                 # 设计变量 + 全站样式（含总页与可研页）
├── app.js                     # 案例库 6 视图交互（原样保留）
├── 404.html                   # 自定义 404，含三页导航
├── robots.txt / sitemap.xml   # 收录与索引（sitemap 列出全部 3 个页面）
├── .nojekyll                  # 避免 GitHub Pages 用 Jekyll 处理
└── README.md                  # 本说明
```

## 本地预览

直接双击 `index.html`（`file://` 下所有交互均可运行），或在本目录执行 `python3 -m http.server 8000` 后访问 `http://localhost:8000/`。

## 更新与养护

- 改文案：直接编辑对应 HTML；保持全站口径与合规表述一致，不改动金额、日期、人物更正说明。
- 改样式：优先修改 `styles.css` 顶部 `:root` 设计变量，避免新增硬编码色值。
- 改交互：编辑 `app.js`，改完运行 `node --check app.js`。
- 新增二级页面：按 `nongfeng-feasibility.html` 结构编写，加 `styles.css`、总页 `index.html` 的索引卡片与站点地图行，并同步更新 `sitemap.xml` 与 `404.html`。
- 更新后本地验证三页互链、案例库 6 视图、搜索与复制，再提交仓库即可自动生效。

## 口径与合规提醒（更新时务必遵守）

- 合伙人只有两档：**237,600**（WorkBuddy 代理服务商，仅 WorkBuddy 权益，自己干）与 **100 万**（AI 创新中心投资合伙人，含腾讯/阿里/字节和 AI 手机等各类联合创新中心权益、中科院授牌报批与富璟科技投资机会，只出资不管理）。
- 12:32 农丰香谷洽谈与 13:13 餐叙为同一位夏总两场连谈；「蒋总」仅用于「原笔记误记为蒋总，现更正为夏总」这类更正说明。
- 「拟挂牌纳斯达克」是规划目标，不得说成已上市或确定挂牌；「中科院授牌」须报批并取得正式授权文件，未获批前只说「可申报/可对接」；237,600 档不得搭售 100 万档权益；不承诺保本与固定收益。
- 农丰香谷口述投资额与备案口径并存，标注「待核验」；可研页所有收入与回本月份为量级估算、非收益承诺；不承诺增产、不承诺中标；明确禁止围标串标。

本站点不收集用户数据，无后端接口、无表单提交、无环境变量与密钥配置。
