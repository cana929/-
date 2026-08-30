import "./styles.css";

document.querySelector("#app").innerHTML = `
  <div class="app-shell">
    <header class="hero">
      <div class="hero__backdrop hero__backdrop--left"></div>
      <div class="hero__backdrop hero__backdrop--right"></div>

      <div class="hero__topline">
        <div>
          <p class="eyebrow">Codex Learning Drive</p>
          <h1>微精通</h1>
        </div>
        <div class="hero__actions">
          <button id="copyTemplateButton" class="soft-button" type="button">复制今日模板</button>
          <button id="installButton" class="ghost-button" type="button" hidden>安装到安卓</button>
        </div>
      </div>

      <div class="hero__content">
        <section class="hero-card hero-card--intro">
          <p class="hero__step">从小白到精通</p>
          <p class="hero__subtitle">
            用 30 天系统学习 Codex，建立从提问、执行、调试到交付的完整使用能力。
          </p>
          <div class="hero-visual">
            <img
              class="hero-visual__image"
              src="./images/codex-hero.jpg"
              alt="驾驶小车冲刺的可爱角色插画"
            />
            <div class="desk-card desk-card--left">提问练习</div>
            <div class="desk-card desk-card--right">Codex 冲刺</div>
          </div>
        </section>

        <section class="hero-card hero-card--progress">
          <div class="progress-block__head">
            <strong id="progressLabel">第 1 天</strong>
            <span id="phaseLabel" class="phase-pill">建地图</span>
          </div>
          <div class="progress-track">
            <div id="progressFill" class="progress-fill"></div>
          </div>
          <div class="hero__stats">
            <article class="stat-card">
              <span>今日任务</span>
              <strong id="todayTaskCount">0</strong>
            </article>
            <article class="stat-card">
              <span>已完成</span>
              <strong id="completedTaskCount">0</strong>
            </article>
            <article class="stat-card">
              <span>连续打卡</span>
              <strong id="streakCount">1</strong>
            </article>
            <article class="stat-card stat-card--accent">
              <span>错因记录</span>
              <strong id="mistakeCount">0</strong>
            </article>
          </div>
        </section>
      </div>
    </header>

    <nav id="screenNav" class="screen-nav">
      <button class="screen-tab is-active" data-screen="dashboard" type="button">总览</button>
      <button class="screen-tab" data-screen="map" type="button">地图</button>
      <button class="screen-tab" data-screen="cards" type="button">卡片</button>
      <button class="screen-tab" data-screen="project" type="button">项目</button>
      <button class="screen-tab" data-screen="review" type="button">复盘</button>
    </nav>

    <main class="screen-stack">
      <section id="screen-dashboard" class="screen is-active">
        <div class="main-grid">
          <section class="panel panel--featured">
            <div class="panel__head">
              <div>
                <p class="section-kicker">01</p>
                <h2>我的学习领域</h2>
              </div>
              <button id="resetDemoButton" class="ghost-button" type="button">恢复示例</button>
            </div>
            <form id="domainForm" class="stack-form">
              <label>
                <span>领域名称</span>
                <input id="domainName" name="domainName" type="text" maxlength="30" required />
              </label>
              <label>
                <span>一句话目标</span>
                <textarea id="domainGoal" name="domainGoal" rows="2" maxlength="120" required></textarea>
              </label>
              <label>
                <span>30 天结果</span>
                <input id="domainOutcome" name="domainOutcome" type="text" maxlength="60" required />
              </label>
              <label>
                <span>当前是第几天</span>
                <input id="currentDay" name="currentDay" type="range" min="1" max="30" value="1" />
              </label>
              <output id="currentDayText" class="range-readout">第 1 天</output>
              <button class="solid-button" type="submit">保存领域设定</button>
            </form>
          </section>

          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">02</p>
                <h2>今日循环</h2>
              </div>
              <span class="mini-chip">10 步闭环</span>
            </div>
            <div id="dailyTaskList" class="task-list"></div>
          </section>

          <section class="panel panel--wide">
            <div class="panel__head">
              <div>
                <p class="section-kicker">03</p>
                <h2>30 天路线图</h2>
              </div>
              <span id="roadmapHint" class="mini-chip">今天聚焦：建地图</span>
            </div>
            <div id="roadmapGrid" class="roadmap-grid"></div>
          </section>
        </div>
      </section>

      <section id="screen-map" class="screen">
        <div class="main-grid">
          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">04</p>
                <h2>知识地图</h2>
              </div>
            </div>
            <form id="conceptForm" class="stack-form">
              <input id="conceptEditId" type="hidden" />
              <label>
                <span>概念名称</span>
                <input id="conceptTitle" type="text" maxlength="30" required />
              </label>
              <label>
                <span>学习阶段</span>
                <select id="conceptStage">
                  <option value="先懂">先懂</option>
                  <option value="会用">会用</option>
                  <option value="会做">会做</option>
                  <option value="待补强">待补强</option>
                </select>
              </label>
              <label>
                <span>一句话解释</span>
                <textarea id="conceptNote" rows="3" maxlength="140" required></textarea>
              </label>
              <div class="action-row">
                <button class="solid-button" type="submit">保存概念</button>
                <button id="cancelConceptEditButton" class="ghost-button" type="button">取消编辑</button>
              </div>
            </form>
          </section>

          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">05</p>
                <h2>概念列表</h2>
              </div>
            </div>
            <div id="conceptList" class="concept-list"></div>
          </section>
        </div>
      </section>

      <section id="screen-cards" class="screen">
        <div class="main-grid">
          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">06</p>
                <h2>自定义压缩卡</h2>
              </div>
              <button id="nextCardButton" class="soft-button" type="button">换一张</button>
            </div>
            <form id="cardForm" class="stack-form">
              <input id="cardEditId" type="hidden" />
              <label>
                <span>卡片标题</span>
                <input id="cardTitle" type="text" maxlength="36" required />
              </label>
              <label>
                <span>一句话解释</span>
                <textarea id="cardOneLiner" rows="2" maxlength="140" required></textarea>
              </label>
              <label>
                <span>关键词</span>
                <input id="cardKeywords" type="text" maxlength="120" placeholder="用 / 分隔" required />
              </label>
              <label>
                <span>应用场景</span>
                <input id="cardScenarios" type="text" maxlength="120" placeholder="用 / 分隔" required />
              </label>
              <label>
                <span>常见误区</span>
                <input id="cardPitfalls" type="text" maxlength="120" placeholder="用 / 分隔" required />
              </label>
              <div class="action-row">
                <button class="solid-button" type="submit">保存卡片</button>
                <button id="cancelCardEditButton" class="ghost-button" type="button">取消编辑</button>
              </div>
            </form>
          </section>

          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">07</p>
                <h2>当前卡片</h2>
              </div>
            </div>
            <article id="compressionCard" class="compression-card"></article>
            <div id="cardList" class="card-library"></div>
          </section>

          <section class="panel panel--wide">
            <div class="panel__head">
              <div>
                <p class="section-kicker">08</p>
                <h2>万能提示词模板</h2>
              </div>
            </div>
            <pre id="templateOutput" class="template-box"></pre>
          </section>
        </div>
      </section>

      <section id="screen-project" class="screen">
        <div class="main-grid">
          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">09</p>
                <h2>最小项目</h2>
              </div>
              <button id="advanceProjectButton" class="soft-button" type="button">推进一格</button>
            </div>
            <div id="projectBoard" class="project-board"></div>
          </section>

          <section class="panel panel--dark">
            <div class="panel__head">
              <div>
                <p class="section-kicker section-kicker--light">10</p>
                <h2>考官模式</h2>
              </div>
              <button id="generateExamButton" class="ghost-button ghost-button--dark" type="button">生成题目</button>
            </div>
            <div id="examArea" class="exam-area"></div>
          </section>
        </div>
      </section>

      <section id="screen-review" class="screen">
        <div class="main-grid">
          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">11</p>
                <h2>错因复盘</h2>
              </div>
            </div>
            <div id="mistakeList" class="mistake-grid"></div>
            <label class="stack-form stack-form--compact">
              <span>今天最常见的错因</span>
              <select id="mistakeType">
                <option value="不懂概念">不懂概念</option>
                <option value="不会应用">不会应用</option>
                <option value="表达不清">表达不清</option>
                <option value="知识混淆">知识混淆</option>
              </select>
            </label>
          </section>

          <section class="panel">
            <div class="panel__head">
              <div>
                <p class="section-kicker">12</p>
                <h2>今日复盘</h2>
              </div>
            </div>
            <div class="review-grid">
              <label class="review-box">
                <span>今天最卡的点</span>
                <textarea id="reviewPain" rows="4" maxlength="220"></textarea>
              </label>
              <label class="review-box">
                <span>明天第一步</span>
                <textarea id="reviewNext" rows="4" maxlength="220"></textarea>
              </label>
            </div>
            <div class="action-row action-row--wrap">
              <button id="saveReviewButton" class="solid-button" type="button">保存复盘</button>
              <button id="exportButton" class="ghost-button" type="button">导出数据</button>
              <label class="ghost-button ghost-button--file">
                导入数据
                <input id="importInput" type="file" accept="application/json" hidden />
              </label>
            </div>
          </section>

          <section class="panel panel--wide">
            <div class="panel__head">
              <div>
                <p class="section-kicker">13</p>
                <h2>历史轨迹</h2>
              </div>
            </div>
            <div id="historyList" class="history-list"></div>
          </section>
        </div>
      </section>
    </main>
  </div>

  <template id="conceptTemplate">
    <article class="concept-item">
      <div class="concept-item__meta">
        <strong></strong>
        <span></span>
      </div>
      <p></p>
      <div class="item-actions">
        <button class="tiny-button" data-action="edit" type="button">编辑</button>
        <button class="tiny-button tiny-button--danger" data-action="delete" type="button">删除</button>
      </div>
    </article>
  </template>
`;

const STORAGE_KEY = "micro-mastery-app-v3";

const DAILY_BLUEPRINT = [
  "复习昨天 5 个关键点",
  "检查今天最薄弱的 1 个点",
  "讲清 3 个核心概念",
  "每个概念配 1 个生活类比",
  "完成 5 道检测题",
  "做 45 分钟小任务",
  "写出今天的验收标准",
  "用考官模式自测一轮",
  "记录 1 个易错点",
  "给明天留 1 个起步动作"
];

const ROADMAP_PHASES = [
  { name: "建地图", days: [1, 2, 3, 4], focus: "先有全局，再学细节" },
  { name: "学概念", days: [5, 6, 7, 8, 9, 10], focus: "解释、类比、例子" },
  { name: "做练习", days: [11, 12, 13, 14, 15, 16], focus: "边学边验证" },
  { name: "小项目", days: [17, 18, 19, 20, 21, 22, 23], focus: "做一个最小成果" },
  { name: "考官测", days: [24, 25, 26, 27], focus: "暴露盲点，重排计划" },
  { name: "压缩固化", days: [28, 29, 30], focus: "形成卡片库和模板库" }
];

const demoState = {
  activeScreen: "dashboard",
  domain: {
    name: "学习使用 Codex",
    goal: "从完全不会用开始，学会把 Codex 用在提问、写代码、改 bug、做项目和交付上。",
    outcome: "30 天后能独立用 Codex 完成一个可演示的小项目，并知道怎么高效协作。",
    currentDay: 6
  },
  concepts: [
    { id: "concept-1", title: "任务拆解", stage: "先懂", note: "先把大目标拆成小任务，Codex 才更容易稳定执行。" },
    { id: "concept-2", title: "上下文提供", stage: "会用", note: "把背景、目标、限制和现状讲清楚，输出质量会明显提高。" },
    { id: "concept-3", title: "代码审查", stage: "先懂", note: "让 Codex 不只写代码，还能帮你发现风险、回归和测试缺口。" },
    { id: "concept-4", title: "验证闭环", stage: "会做", note: "每次都要检查改动、跑验证，再决定是否继续推进。" }
  ],
  dailyTasks: DAILY_BLUEPRINT.map((title, index) => ({
    id: index + 1,
    title,
    done: index < 3
  })),
  cards: [
    {
      id: "card-1",
      title: "任务拆解压缩卡",
      oneLiner: "让 Codex 高效干活的前提，不是多说，而是把任务边界拆清楚。",
      keywords: ["目标", "现状", "限制", "文件", "验收标准"],
      scenarios: ["修 bug", "做页面", "重构功能"],
      pitfalls: ["一句话丢任务", "没有验收条件"]
    },
    {
      id: "card-2",
      title: "上下文压缩卡",
      oneLiner: "Codex 不是读心术，越清楚的上下文，越能减少来回返工。",
      keywords: ["背景", "代码位置", "期望结果", "异常现象", "优先级"],
      scenarios: ["解释代码", "新增需求", "排查错误"],
      pitfalls: ["只说结果", "不给文件和现状"]
    }
  ],
  activeCardIndex: 0,
  project: {
    currentStep: 2,
    steps: [
      { title: "选一个真实 Codex 使用场景", detail: "比如改网页、修 bug、读项目、做小工具，越具体越好。" },
      { title: "写出输入和输出", detail: "明确你给 Codex 什么信息，最终希望交付什么结果。" },
      { title: "列出验收标准", detail: "至少写 3 条可以直接检查的完成标准。" },
      { title: "做出一个可演示版本", detail: "先让流程跑通，再继续优化交互和细节。" },
      { title: "跑一轮自测", detail: "检查提示词、改动结果和验证步骤是否都闭环。" }
    ]
  },
  mistakes: {
    "不懂概念": 1,
    "不会应用": 2,
    "表达不清": 1,
    "知识混淆": 0
  },
  review: {
    pain: "",
    next: "",
    mistakeType: "不会应用"
  },
  reviewHistory: [],
  streak: 3
};

let state = loadState();
let deferredInstallPrompt = null;

const els = {
  domainForm: document.querySelector("#domainForm"),
  domainName: document.querySelector("#domainName"),
  domainGoal: document.querySelector("#domainGoal"),
  domainOutcome: document.querySelector("#domainOutcome"),
  currentDay: document.querySelector("#currentDay"),
  currentDayText: document.querySelector("#currentDayText"),
  conceptList: document.querySelector("#conceptList"),
  conceptForm: document.querySelector("#conceptForm"),
  conceptEditId: document.querySelector("#conceptEditId"),
  conceptTitle: document.querySelector("#conceptTitle"),
  conceptStage: document.querySelector("#conceptStage"),
  conceptNote: document.querySelector("#conceptNote"),
  dailyTaskList: document.querySelector("#dailyTaskList"),
  compressionCard: document.querySelector("#compressionCard"),
  cardList: document.querySelector("#cardList"),
  cardForm: document.querySelector("#cardForm"),
  cardEditId: document.querySelector("#cardEditId"),
  cardTitle: document.querySelector("#cardTitle"),
  cardOneLiner: document.querySelector("#cardOneLiner"),
  cardKeywords: document.querySelector("#cardKeywords"),
  cardScenarios: document.querySelector("#cardScenarios"),
  cardPitfalls: document.querySelector("#cardPitfalls"),
  projectBoard: document.querySelector("#projectBoard"),
  examArea: document.querySelector("#examArea"),
  roadmapGrid: document.querySelector("#roadmapGrid"),
  roadmapHint: document.querySelector("#roadmapHint"),
  templateOutput: document.querySelector("#templateOutput"),
  mistakeList: document.querySelector("#mistakeList"),
  mistakeType: document.querySelector("#mistakeType"),
  historyList: document.querySelector("#historyList"),
  todayTaskCount: document.querySelector("#todayTaskCount"),
  completedTaskCount: document.querySelector("#completedTaskCount"),
  streakCount: document.querySelector("#streakCount"),
  mistakeCount: document.querySelector("#mistakeCount"),
  progressLabel: document.querySelector("#progressLabel"),
  phaseLabel: document.querySelector("#phaseLabel"),
  progressFill: document.querySelector("#progressFill"),
  reviewPain: document.querySelector("#reviewPain"),
  reviewNext: document.querySelector("#reviewNext"),
  installButton: document.querySelector("#installButton"),
  importInput: document.querySelector("#importInput"),
  screenNav: document.querySelector("#screenNav")
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(demoState);
    return mergeState(JSON.parse(raw));
  } catch {
    return structuredClone(demoState);
  }
}

function mergeState(raw) {
  const concepts = (raw.concepts || structuredClone(demoState.concepts)).map((concept, index) => ({
    id: concept.id || `concept-restored-${index + 1}`,
    title: concept.title || "",
    stage: concept.stage || "先懂",
    note: concept.note || ""
  }));

  const cards = (raw.cards || structuredClone(demoState.cards)).map((card, index) => ({
    id: card.id || `card-restored-${index + 1}`,
    title: card.title || "",
    oneLiner: card.oneLiner || "",
    keywords: card.keywords || [],
    scenarios: card.scenarios || [],
    pitfalls: card.pitfalls || []
  }));

  return {
    ...structuredClone(demoState),
    ...raw,
    domain: { ...structuredClone(demoState.domain), ...(raw.domain || {}) },
    project: {
      ...structuredClone(demoState.project),
      ...(raw.project || {}),
      steps: raw.project?.steps || structuredClone(demoState.project.steps)
    },
    mistakes: { ...structuredClone(demoState.mistakes), ...(raw.mistakes || {}) },
    review: { ...structuredClone(demoState.review), ...(raw.review || {}) },
    reviewHistory: raw.reviewHistory || [],
    activeScreen: raw.activeScreen || "dashboard",
    concepts,
    cards,
    dailyTasks:
      raw.dailyTasks ||
      DAILY_BLUEPRINT.map((title, index) => ({ id: index + 1, title, done: false }))
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  renderDomain();
  renderConcepts();
  renderTasks();
  renderCard();
  renderCardLibrary();
  renderRoadmap();
  renderProject();
  renderExam();
  renderMistakes();
  renderTemplate();
  renderReview();
  renderHistory();
  renderStats();
  renderNav();
  renderEditors();
}

function getPhaseByDay(day) {
  return ROADMAP_PHASES.find((phase) => phase.days.includes(day)) || ROADMAP_PHASES[0];
}

function renderDomain() {
  els.domainName.value = state.domain.name;
  els.domainGoal.value = state.domain.goal;
  els.domainOutcome.value = state.domain.outcome;
  els.currentDay.value = String(state.domain.currentDay);
  els.currentDayText.textContent = `第 ${state.domain.currentDay} 天`;
}

function renderConcepts() {
  els.conceptList.innerHTML = "";
  const template = document.querySelector("#conceptTemplate");

  state.concepts.forEach((concept) => {
    const node = template.content.cloneNode(true);
    node.querySelector("strong").textContent = concept.title;
    node.querySelector("span").textContent = concept.stage;
    node.querySelector("p").textContent = concept.note;
    node.querySelector(".concept-item").dataset.id = concept.id;
    els.conceptList.appendChild(node);
  });
}

function renderTasks() {
  els.dailyTaskList.innerHTML = "";

  state.dailyTasks.forEach((task, index) => {
    const item = document.createElement("article");
    item.className = "task-item";
    item.innerHTML = `
      <div class="task-item__top">
        <strong>${String(index + 1).padStart(2, "0")} ${task.title}</strong>
        <small>${task.done ? "已完成" : "待完成"}</small>
      </div>
      <label class="checkbox-line">
        <input data-task-id="${task.id}" type="checkbox" ${task.done ? "checked" : ""} />
        <span>完成后勾选，猫猫会帮你更新今日进度</span>
      </label>
    `;
    els.dailyTaskList.appendChild(item);
  });
}

function renderCard() {
  const card = state.cards[state.activeCardIndex] || state.cards[0];
  if (!card) {
    els.compressionCard.innerHTML = "<p>先创建一张压缩卡。</p>";
    return;
  }

  els.compressionCard.innerHTML = `
    <div class="compression-card__top">
      <span class="cat-tag">猫猫记忆卡</span>
      <h3>${card.title}</h3>
    </div>
    <p>${card.oneLiner}</p>
    <div><strong>5 个关键词</strong><p>${card.keywords.join(" / ")}</p></div>
    <div><strong>3 个应用场景</strong><p>${card.scenarios.join(" / ")}</p></div>
    <div><strong>常见误区</strong><p>${card.pitfalls.join(" / ")}</p></div>
  `;
}

function renderCardLibrary() {
  els.cardList.innerHTML = "";
  if (!state.cards.length) {
    els.cardList.innerHTML = '<article class="library-item"><p>还没有压缩卡，先新建一张。</p></article>';
    return;
  }

  state.cards.forEach((card, index) => {
    const item = document.createElement("article");
    item.className = "library-item";
    item.dataset.id = card.id;
    item.innerHTML = `
      <div class="library-item__head">
        <strong>${card.title}</strong>
        <small>${index === state.activeCardIndex ? "当前展示" : "卡片库"}</small>
      </div>
      <p>${card.oneLiner}</p>
      <div class="item-actions">
        <button class="tiny-button" data-action="show" type="button">查看</button>
        <button class="tiny-button" data-action="edit" type="button">编辑</button>
        <button class="tiny-button tiny-button--danger" data-action="delete" type="button">删除</button>
      </div>
    `;
    els.cardList.appendChild(item);
  });
}

function renderRoadmap() {
  const day = state.domain.currentDay;
  const phase = getPhaseByDay(day);
  els.roadmapGrid.innerHTML = "";
  els.roadmapHint.textContent = `今天聚焦：${phase.name}`;

  Array.from({ length: 30 }, (_, index) => index + 1).forEach((roadDay) => {
    const currentPhase = getPhaseByDay(roadDay);
    const item = document.createElement("article");
    const classes = ["roadmap-day"];
    if (roadDay < day) classes.push("is-done");
    if (roadDay === day) classes.push("is-current");
    item.className = classes.join(" ");
    item.innerHTML = `
      <small>DAY ${roadDay}</small>
      <strong>${currentPhase.name}</strong>
      <p>${buildRoadmapTask(roadDay)}</p>
    `;
    els.roadmapGrid.appendChild(item);
  });
}

function buildRoadmapTask(day) {
  const subject = state.domain.name || "这个领域";
  const mod = (day - 1) % 5;

  if (day <= 4) {
    return ["定义领域问题", "写 10 个核心概念", "整理最小必知", "画出学习顺序", "建立案例池"][mod];
  }
  if (day <= 10) {
    return ["解释 3 个概念", "给 3 个类比", "找 2 个案例", "做 5 道题", "记录 1 个误区"][mod];
  }
  if (day <= 16) {
    return [`用 ${subject} 做小练习`, "输出一页总结", "纠正错因", "复讲核心概念", "更新压缩卡"][mod];
  }
  if (day <= 23) {
    return ["定义小项目功能", "拆输入输出", "做一屏可用界面", "补验收标准", "演示并修正"][mod];
  }
  if (day <= 27) {
    return ["抽查概念题", "抽查场景题", "做综合题", "补 3 个漏洞", "重排行动顺序"][mod];
  }
  return ["压缩成卡片", "沉淀成模板", "做最终展示", "回顾 30 天", "规划下一轮"][mod];
}

function renderProject() {
  els.projectBoard.innerHTML = "";
  state.project.steps.forEach((step, index) => {
    const item = document.createElement("article");
    const statusClass =
      index < state.project.currentStep
        ? "is-done"
        : index === state.project.currentStep
          ? "is-current"
          : "";
    item.className = `project-step ${statusClass}`.trim();
    item.innerHTML = `
      <div class="project-step__top">
        <strong>STEP ${index + 1}</strong>
        <small>${index < state.project.currentStep ? "完成" : index === state.project.currentStep ? "当前" : "未开始"}</small>
      </div>
      <p>${step.title}</p>
      <small>${step.detail}</small>
    `;
    els.projectBoard.appendChild(item);
  });
}

function renderExam() {
  const concepts = pickRandom(state.concepts, Math.min(3, state.concepts.length));
  const questions = concepts.map(
    (concept, index) =>
      `${index + 1}. 请用小学生能懂的话解释“${concept.title}”，再补一个实际场景。`
  );

  els.examArea.innerHTML = `
    <article class="exam-card">
      <small>严格考官模式</small>
      <h3>今天的 3 题</h3>
      <ol>${questions.map((question) => `<li>${question}</li>`).join("")}</ol>
      <p>评分标准：解释清楚、举出场景、说出一个易错点。</p>
    </article>
  `;
}

function renderMistakes() {
  els.mistakeList.innerHTML = "";
  Object.entries(state.mistakes).forEach(([label, count]) => {
    const item = document.createElement("article");
    item.className = "mistake-card";
    item.innerHTML = `<strong>${label}</strong><span>${count} 次</span>`;
    els.mistakeList.appendChild(item);
  });
  els.mistakeType.value = state.review.mistakeType;
}

function renderTemplate() {
  const template = [
    `领域：${state.domain.name}`,
    `目标：${state.domain.goal}`,
    `30 天结果：${state.domain.outcome}`,
    `今天：第 ${state.domain.currentDay} 天，当前阶段是 ${getPhaseByDay(state.domain.currentDay).name}`,
    "请按“先全局后细节、解释+类比+案例+练习、必须有输出和验收”的原则，给我：",
    "1. 今天最值得学的 3 个概念",
    "2. 每个概念的一句话解释",
    "3. 每个概念的 1 个生活类比",
    "4. 5 道检测题，不要先给答案",
    "5. 一个 45 分钟可完成的小任务",
    "6. 今天的验收标准",
    "7. 明天的第一步建议"
  ].join("\n");
  els.templateOutput.textContent = template;
}

function renderReview() {
  els.reviewPain.value = state.review.pain;
  els.reviewNext.value = state.review.next;
}

function renderHistory() {
  els.historyList.innerHTML = "";
  if (!state.reviewHistory.length) {
    els.historyList.innerHTML =
      '<article class="history-item"><strong>还没有历史复盘</strong><p>保存一次复盘后，这里会开始形成你的学习轨迹。</p></article>';
    return;
  }

  state.reviewHistory
    .slice(-3)
    .reverse()
    .forEach((entry) => {
      const item = document.createElement("article");
      item.className = "history-item";
      item.innerHTML = `
        <strong>${entry.date} · ${entry.mistakeType}</strong>
        <p>卡点：${entry.pain || "未填写"}</p>
        <p>明日动作：${entry.next || "未填写"}</p>
      `;
      els.historyList.appendChild(item);
    });
}

function renderStats() {
  const total = state.dailyTasks.length;
  const completed = state.dailyTasks.filter((task) => task.done).length;
  const mistakeTotal = Object.values(state.mistakes).reduce((sum, count) => sum + count, 0);
  const day = state.domain.currentDay;
  const phase = getPhaseByDay(day);

  els.todayTaskCount.textContent = String(total);
  els.completedTaskCount.textContent = String(completed);
  els.streakCount.textContent = String(state.streak);
  els.mistakeCount.textContent = String(mistakeTotal);
  els.progressLabel.textContent = `第 ${day} 天`;
  els.phaseLabel.textContent = phase.name;
  els.progressFill.style.width = `${(day / 30) * 100}%`;
}

function renderNav() {
  document.querySelectorAll(".screen-tab").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.screen === state.activeScreen);
  });

  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("is-active", screen.id === `screen-${state.activeScreen}`);
  });
}

function renderEditors() {
  if (!els.conceptEditId.value) {
    els.conceptForm.reset();
    els.conceptStage.value = "先懂";
  }

  if (!els.cardEditId.value) {
    els.cardForm.reset();
  }
}

function pickRandom(list, count) {
  return [...list].sort(() => Math.random() - 0.5).slice(0, count);
}

function exportState() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "micro-mastery-backup.json";
  link.click();
  URL.revokeObjectURL(url);
}

function importState(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = mergeState(JSON.parse(String(reader.result)));
      saveState();
      render();
      alert("导入成功");
    } catch {
      alert("导入失败：文件格式不正确");
    }
  };
  reader.readAsText(file);
}

async function copyTemplate() {
  try {
    await navigator.clipboard.writeText(els.templateOutput.textContent);
    alert("模板已复制");
  } catch {
    alert("复制失败，请手动长按复制");
  }
}

function normalizeListInput(value) {
  return value
    .split("/")
    .map((item) => item.trim())
    .filter(Boolean);
}

function openConceptEditor(concept) {
  els.conceptEditId.value = concept.id;
  els.conceptTitle.value = concept.title;
  els.conceptStage.value = concept.stage;
  els.conceptNote.value = concept.note;
}

function clearConceptEditor() {
  els.conceptEditId.value = "";
  els.conceptForm.reset();
  els.conceptStage.value = "先懂";
}

function openCardEditor(card) {
  els.cardEditId.value = card.id;
  els.cardTitle.value = card.title;
  els.cardOneLiner.value = card.oneLiner;
  els.cardKeywords.value = card.keywords.join(" / ");
  els.cardScenarios.value = card.scenarios.join(" / ");
  els.cardPitfalls.value = card.pitfalls.join(" / ");
}

function clearCardEditor() {
  els.cardEditId.value = "";
  els.cardForm.reset();
}

els.screenNav.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  state.activeScreen = target.dataset.screen;
  saveState();
  renderNav();
});

els.domainForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.domain = {
    name: els.domainName.value.trim(),
    goal: els.domainGoal.value.trim(),
    outcome: els.domainOutcome.value.trim(),
    currentDay: Number(els.currentDay.value)
  };
  saveState();
  render();
});

els.currentDay.addEventListener("input", () => {
  els.currentDayText.textContent = `第 ${els.currentDay.value} 天`;
});

els.conceptForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = els.conceptEditId.value;
  const concept = {
    id: id || `concept-${Date.now()}`,
    title: els.conceptTitle.value.trim(),
    stage: els.conceptStage.value,
    note: els.conceptNote.value.trim()
  };

  if (id) {
    state.concepts = state.concepts.map((item) => (item.id === id ? concept : item));
  } else {
    state.concepts.unshift(concept);
  }

  clearConceptEditor();
  saveState();
  render();
});

document.querySelector("#cancelConceptEditButton").addEventListener("click", clearConceptEditor);

document.querySelector("#resetDemoButton").addEventListener("click", () => {
  state = structuredClone(demoState);
  saveState();
  render();
});

els.dailyTaskList.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  const id = Number(target.dataset.taskId);
  state.dailyTasks = state.dailyTasks.map((task) =>
    task.id === id ? { ...task, done: target.checked } : task
  );
  saveState();
  renderStats();
  renderTasks();
});

document.querySelector("#nextCardButton").addEventListener("click", () => {
  if (!state.cards.length) return;
  state.activeCardIndex = (state.activeCardIndex + 1) % state.cards.length;
  saveState();
  renderCard();
  renderCardLibrary();
});

els.conceptList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const item = target.closest(".concept-item");
  const id = item?.dataset.id;
  const concept = state.concepts.find((entry) => entry.id === id);
  if (!concept) return;

  if (target.dataset.action === "edit") {
    openConceptEditor(concept);
    state.activeScreen = "map";
    saveState();
    renderNav();
    return;
  }

  if (target.dataset.action === "delete") {
    state.concepts = state.concepts.filter((entry) => entry.id !== id);
    saveState();
    render();
  }
});

els.cardForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = els.cardEditId.value;
  const card = {
    id: id || `card-${Date.now()}`,
    title: els.cardTitle.value.trim(),
    oneLiner: els.cardOneLiner.value.trim(),
    keywords: normalizeListInput(els.cardKeywords.value),
    scenarios: normalizeListInput(els.cardScenarios.value),
    pitfalls: normalizeListInput(els.cardPitfalls.value)
  };

  if (id) {
    state.cards = state.cards.map((item) => (item.id === id ? card : item));
  } else {
    state.cards.unshift(card);
    state.activeCardIndex = 0;
  }

  clearCardEditor();
  saveState();
  render();
});

document.querySelector("#cancelCardEditButton").addEventListener("click", clearCardEditor);

document.querySelector("#advanceProjectButton").addEventListener("click", () => {
  state.project.currentStep = Math.min(
    state.project.currentStep + 1,
    state.project.steps.length - 1
  );
  saveState();
  renderProject();
});

document.querySelector("#generateExamButton").addEventListener("click", renderExam);
document.querySelector("#copyTemplateButton").addEventListener("click", copyTemplate);

els.cardList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const item = target.closest(".library-item");
  const id = item?.dataset.id;
  const card = state.cards.find((entry) => entry.id === id);
  const index = state.cards.findIndex((entry) => entry.id === id);
  if (!card || index < 0) return;

  if (target.dataset.action === "show") {
    state.activeCardIndex = index;
    saveState();
    renderCardLibrary();
    renderCard();
    return;
  }

  if (target.dataset.action === "edit") {
    openCardEditor(card);
    return;
  }

  if (target.dataset.action === "delete") {
    state.cards = state.cards.filter((entry) => entry.id !== id);
    state.activeCardIndex = Math.max(0, Math.min(state.activeCardIndex, state.cards.length - 1));
    saveState();
    render();
  }
});

document.querySelector("#saveReviewButton").addEventListener("click", () => {
  const pain = els.reviewPain.value.trim();
  const next = els.reviewNext.value.trim();
  const mistakeType = els.mistakeType.value;

  state.review = { pain, next, mistakeType };
  state.mistakes[mistakeType] = (state.mistakes[mistakeType] || 0) + 1;
  state.reviewHistory.push({
    date: new Date().toLocaleDateString("zh-CN"),
    pain,
    next,
    mistakeType
  });
  state.streak += 1;
  saveState();
  render();
  alert("复盘已保存");
});

document.querySelector("#exportButton").addEventListener("click", exportState);

els.importInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (file) {
    importState(file);
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  els.installButton.hidden = false;
});

els.installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  els.installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

render();
