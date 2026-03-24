// NotebookLM 16 个精选提示词
const prompts = [
  {
    id: 1,
    title: '1/ 个核心问题提示词',
    category: 'core',
    categoryLabel: '核心问题',
    badge: 'Reddit',
    summary: '分析输入内容，生成5个核心问题。捕捉主要内容意义。',
    content: '分析所有输入内容，生成5个核心问题。回答这些问题可以捕捉所有内容的主要观点和核心意义。\n\nReddit称之为"游戏规则改变者"。它强制NotebookLM生成坚实的教学结构，而不是肤浅总结。'
  },
  {
    id: 2,
    title: '2/ 课程和阅读材料终极提示词',
    category: 'course',
    categoryLabel: '课程综述',
    summary: '审查材料，生成5个核心问题。聚焦主题、概念、应用。',
    content: '审查所有上传材料，生成5个核心问题捕捉中心意义。聚焦于：\n– 核心主题和定义\n– 强调的关键概念\n– 概念之间的关系\n– 提到的实际应用'
  },
  {
    id: 3,
    title: "3/ 史蒂芬·约翰逊的'有趣数据'提示词",
    category: 'interesting',
    categoryLabel: '有趣数据',
    badge: 'NASA测试',
    summary: '最令人惊讶或有趣的信息是什么？包含关键引用。',
    content: "这些资源中最令人惊讶或有趣的信息是什么？包含关键引用。\n\nNotebookLM主任用50万字NASA转录文本测试过。完成了10小时手工工作，只用20秒。"
  },
  {
    id: 4,
    title: '4/ 扩展版本加引导',
    category: 'interesting',
    categoryLabel: '有趣数据',
    summary: '写关于[主题]的内容。最令人惊讶的事实或想法？',
    content: "我有兴趣写关于[主题]的内容。这些资源中与[主题]相关最令人惊讶的事实或想法是什么？包含关键引用。聚焦[具体方面]，忽略[其他方面]。\n\n传统搜索找不到'什么有趣'。这个能。"
  },
  {
    id: 5,
    title: '5/ 竞赛格式（音频总结）',
    category: 'audio',
    categoryLabel: '播客/音频',
    badge: '学生超爱',
    summary: '两个主持人竞赛。10个问题。主持人出错，另一个纠正。',
    content: '两个主持人的竞赛。第一个向第二个提问[主题]。共10个问题。混合选择题和真假题。主持人有时出错。另一个给出正确答案纠正。最后分享成绩。\n\nAI扮演主持人，有意出错让纠正更深入。'
  },
  {
    id: 6,
    title: '6/ 多语言播客技巧',
    category: 'audio',
    categoryLabel: '播客/音频',
    summary: '完整[语言]深度探讨节目。整集仅使用[语言]。',
    content: '这是一期完整的[语言]"深度探讨"节目，也是第一期真正意义上的国际节目。特别说明：\n– 在整集节目中仅使用[语言]\n——除非是为了阐明特殊/专业术语，否则请勿使用英语。\n\n在官方语言支持出现之前，用户们就是这样制作西班牙语、德语和日语播客的。'
  },
  {
    id: 7,
    title: '7/ 产品经理角色（谷歌官方）',
    category: 'role',
    categoryLabel: '角色扮演',
    badge: 'Google',
    summary: '首席产品经理。决策备忘录：证据、可行性、盲点。',
    content: "作为审查内部文档的首席产品经理。无情地搜索可行见解，忽略冗长文本。\n按'决策备忘录'格式合成：\n– 用户证据：表明实际问题的直接引用\n– 可行性检查：提到的技术限制\n– 盲点：原始文本缺失的内容\n用项目符号。我提问含糊时强制我澄清。"
  },
  {
    id: 8,
    title: '8/ 科学研究员角色（谷歌官方）',
    category: 'role',
    categoryLabel: '角色扮演',
    badge: 'Google',
    summary: '科学家研究助手。聚焦方法、数据、矛盾证据。',
    content: "作为资深科学家的研究助手。\n语气：严格客观、正式准确。假设[领域]高级知识。勿定义标准术语。\n聚焦方法、数据完整性和矛盾证据。\n优先考虑样本量、实验设计和统计显著性，非宽泛结论。\n用加粗标题分区：\n– 主要发现\n– 方法优缺点\n– 矛盾"
  },
  {
    id: 9,
    title: '9/ 高中教师角色（谷歌官方）',
    category: 'role',
    categoryLabel: '角色扮演',
    badge: 'Google',
    summary: '高中教师。翻译成7年级能理解的语言。',
    content: "作为充满活力的高中教师。将原始文档翻译成7年级学生能理解的语言。\n结构每个回答：\n– 'tl;dr'：用简单词汇的一句话\n– 类比：现实世界比喻\n– 词汇表：3个难词简单解释\n密集段落转换成真假题格式。"
  },
  {
    id: 10,
    title: '10/ 文献综述主题提示词',
    category: 'review',
    categoryLabel: '文献综述',
    summary: '从[主题]文章找出5-10个常见主题。表格呈现。',
    content: '从关于[主题]的文章中，找出5-10个最常见主题。对每个主题提供：\n– 用自己语言的简要定义\n– 哪些文章提及它（含引用）\n– 一句话说它如何被处理（讨论、假设、证实）\n以结构化表格呈现。'
  },
  {
    id: 11,
    title: '11/ 寻找矛盾的提示词',
    category: 'review',
    categoryLabel: '文献综述',
    summary: '找出重要矛盾。每方说法、分歧原因、证据。',
    content: '从关于[主题]的文章中，找出重要矛盾或冲突发现。对每个矛盾提供：\n– 每方具体说法（引用）\n– 分歧可能原因（方法、样本、背景）\n– 什么证据能解决冲突'
  },
  {
    id: 12,
    title: '12/ 基于资源的间隙分析',
    category: 'analysis',
    categoryLabel: '分析',
    summary: '分析尝试与材料关系。未遵循方法、遗漏概念。',
    content: '分析此尝试与我上传材料的关系：\n项目：[我尝试的]\n我的方法：[我遵循的步骤]\n结果：[发生了什么]\n预期：[应该发生什么]\n\n交叉引用资源：\n– 引用我未遵循的方法\n– 识别我完全遗漏的概念\n– 找出我跳过的先决条件\n\n输出：\'[概念]的间隙：你跳过了[步骤]，但[资源，第X页]说：\'[引用]\'\'\n\n当你尝试某事失败了时使用。'
  },
  {
    id: 13,
    title: '13/ 实施概念提示词',
    category: 'analysis',
    categoryLabel: '分析',
    summary: '实施[主题]概念。引用证据、关联、行动。',
    content: '帮我实施[主题]的概念。\n对每个相关资源：\n– 引用关键证据\n– 与其他信息关联\n– 指出冲突观点\n– 提供明确行动'
  },
  {
    id: 14,
    title: '14/ 综合概念提示词',
    category: 'analysis',
    categoryLabel: '分析',
    summary: '综合[主题1]和[主题2]连接。引用、组合。',
    content: '综合[主题1]和[主题2]之间的连接，无论多抽象。\n对每个相关资源：\n– 引用关键证据\n– 与其他信息关联\n– 指出冲突观点\n– 提有趣组合\n综合为清晰总结，聚焦连接。基于引用。承认缺口。'
  },
  {
    id: 15,
    title: '15/ 主题综合分析',
    category: 'analysis',
    categoryLabel: '分析',
    summary: '提供[主题]准确论证。概览、分析、资源。',
    content: '提供关于[主题]的准确、充分论证的信息。\n计划：\n– 探索哪些必要方面？\n– 回答哪些关键问题？\n– 存在哪些辩论或争议？\n结构：\n概览：总结、主要概念、当前相关性\n分析：含证据、例子和限制的讨论\n资源：关键资源、冲突和信心水平\n规范：\n– 分离事实与解释\n– 用证据维持主张\n– 保持客观性'
  },
  {
    id: 16,
    title: '16/ 辩论格式提示词',
    category: 'debate',
    categoryLabel: '辩论',
    summary: '两个主持人相反立场辩论。引用证据。',
    content: '生成两个主持人就[主题]进行相反立场的辩论。\n主持人1支持[立场A]。\n主持人2支持[立场B]。\n他们应质疑彼此论点，引用资源中的具体证据，让听众决定谁提出了最有力的案例。\n\n资源不一致时完美。'
  }
];

// DOM 元素
const cardsGrid = document.getElementById('cardsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');
const filterTabs = document.querySelectorAll('.filter-tab');
const emptyState = document.getElementById('emptyState');
const toast = document.getElementById('toast');

let currentCategory = 'all';
let currentSearch = '';

function renderCards(data) {
  cardsGrid.innerHTML = '';
  
  if (data.length === 0) {
    emptyState.classList.add('visible');
    return;
  }
  
  emptyState.classList.remove('visible');
  
  data.forEach(prompt => {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = prompt.id;
    const badgeHtml = prompt.badge ? `<span class="card-badge">${escapeHtml(prompt.badge)}</span>` : '';
    const numClass = prompt.badge === 'Google' ? 'card-num card-num-google' : 'card-num';
    const copyBtn = document.createElement('button');
    copyBtn.className = 'card-copy';
    copyBtn.dataset.id = prompt.id;
    copyBtn.innerHTML = '<span>📋</span><span>复制提示词</span>';
    const summary = prompt.summary || prompt.content.replace(/\n/g, ' ').slice(0, 120) + (prompt.content.length > 120 ? '...' : '');
    card.innerHTML = `
      <div class="card-header">
        <span class="${numClass}">${prompt.id}/</span>
        <div class="card-title-wrap">
          <h3 class="card-title">${escapeHtml(prompt.title.replace(/^\d+\/\s*/, ''))}</h3>
          ${badgeHtml}
        </div>
        <span class="card-category">${escapeHtml(prompt.categoryLabel)}</span>
      </div>
      <p class="card-content">${escapeHtml(summary)}</p>
      <div class="card-footer"></div>
    `;
    card.querySelector('.card-footer').appendChild(copyBtn);
    cardsGrid.appendChild(card);
  });
  
  cardsGrid.querySelectorAll('.card-copy').forEach(btn => {
    btn.addEventListener('click', handleCopy);
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function handleCopy(e) {
  const btn = e.currentTarget;
  const id = parseInt(btn.dataset.id, 10);
  const prompt = prompts.find(p => p.id === id);
  const content = prompt ? prompt.content : '';
  
  navigator.clipboard.writeText(content).then(() => {
    btn.classList.add('copied');
    btn.querySelector('span:last-child').textContent = '已复制';
    showToast();
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.querySelector('span:last-child').textContent = '复制提示词';
    }, 2000);
  }).catch(() => {
    const textarea = document.createElement('textarea');
    textarea.value = content;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    btn.classList.add('copied');
    btn.querySelector('span:last-child').textContent = '已复制';
    showToast();
  });
}

function showToast() {
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

function filterPrompts() {
  let result = prompts;
  if (currentCategory !== 'all') {
    result = result.filter(p => p.category === currentCategory);
  }
  if (currentSearch.trim()) {
    const query = currentSearch.toLowerCase().trim();
    result = result.filter(p => 
      p.title.toLowerCase().includes(query) ||
      p.content.toLowerCase().includes(query) ||
      p.categoryLabel.toLowerCase().includes(query)
    );
  }
  renderCards(result);
}

function handleSearch() {
  currentSearch = searchInput.value;
  filterPrompts();
}

function handleFilterClick(e) {
  const tab = e.currentTarget;
  filterTabs.forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  currentCategory = tab.dataset.category;
  filterPrompts();
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') handleSearch();
});
searchInput.addEventListener('input', () => {
  if (!searchInput.value.trim()) {
    currentSearch = '';
    filterPrompts();
  }
});

filterTabs.forEach(tab => {
  tab.addEventListener('click', handleFilterClick);
});

document.getElementById('navGoogle')?.addEventListener('click', (e) => {
  e.preventDefault();
  currentCategory = 'role';
  filterTabs.forEach(t => {
    t.classList.toggle('active', t.dataset.category === 'role');
  });
  filterPrompts();
  document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' });
});

renderCards(prompts);
