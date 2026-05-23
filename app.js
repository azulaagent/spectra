// ── Horizontal Slide Navigation ──
const container = document.getElementById('slidesContainer');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;
const totalSlides = 4;

function goToSlide(n) {
  if (n < 0 || n >= totalSlides) return;
  currentSlide = n;
  container.scrollTo({ left: n * window.innerWidth, behavior: 'smooth' });
  updateDots();
}

function updateDots() {
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));

dots.forEach(dot => {
  dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.slide)));
});

// Track scroll position to update dots
let scrollTimeout;
container.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const idx = Math.round(container.scrollLeft / window.innerWidth);
    if (idx !== currentSlide) {
      currentSlide = idx;
      updateDots();
    }
  }, 100);
});

// Keyboard nav
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'TEXTAREA') return;
  if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
  if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
});

// ── Code Samples ──
const samples = {
  fibonacci: `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
  binary: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}`,
  api: `async function handleRequest(req) {
  const data = validateInput(req.body);
  if (!data) return res.status(400).json({ error: 'Invalid' });

  const user = await authenticate(req.headers);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  const result = await processData(data);
  await saveToDatabase(result);

  return res.status(200).json({ success: true, data: result });
}`
};

// ── Flow Templates ──
const flowTemplates = {
  fibonacci: {
    nodes: [
      { id: '1', type: 'start', label: 'fibonacci(n)', x: 180, y: 20 },
      { id: '2', type: 'decision', label: 'n <= 1?', x: 180, y: 90 },
      { id: '3', type: 'process', label: 'return n', x: 50, y: 170 },
      { id: '4', type: 'process', label: 'fibonacci(n-1)', x: 310, y: 170 },
      { id: '5', type: 'process', label: 'fibonacci(n-2)', x: 310, y: 240 },
      { id: '6', type: 'process', label: 'return a + b', x: 310, y: 310 },
      { id: '7', type: 'end', label: 'result', x: 180, y: 390 },
    ],
    connections: [['1','2'],['2','3'],['2','4'],['4','5'],['5','6'],['3','7'],['6','7']],
    complexity: 'O(2^n) exponential',
    language: 'javascript',
    insight: 'recursive with overlapping subproblems'
  },
  binary: {
    nodes: [
      { id: '1', type: 'start', label: 'binarySearch(arr, target)', x: 140, y: 20 },
      { id: '2', type: 'io', label: 'low=0, high=n-1', x: 140, y: 90 },
      { id: '3', type: 'decision', label: 'low <= high?', x: 140, y: 160 },
      { id: '4', type: 'process', label: 'mid = (low+high)/2', x: 140, y: 240 },
      { id: '5', type: 'decision', label: 'arr[mid] == target?', x: 140, y: 310 },
      { id: '6', type: 'end', label: 'return mid', x: 10, y: 390 },
      { id: '7', type: 'decision', label: 'arr[mid] < target?', x: 310, y: 310 },
      { id: '8', type: 'process', label: 'low = mid + 1', x: 230, y: 390 },
      { id: '9', type: 'process', label: 'high = mid - 1', x: 390, y: 390 },
      { id: '10', type: 'end', label: 'return -1', x: 140, y: 470 },
    ],
    connections: [['1','2'],['2','3'],['3','4'],['3','10'],['4','5'],['5','6'],['5','7'],['7','8'],['7','9'],['8','3'],['9','3']],
    complexity: 'O(log n) logarithmic',
    language: 'javascript',
    insight: 'efficient divide-and-conquer for sorted arrays'
  },
  api: {
    nodes: [
      { id: '1', type: 'start', label: 'handleRequest(req)', x: 140, y: 20 },
      { id: '2', type: 'function', label: 'validateInput(body)', x: 140, y: 90 },
      { id: '3', type: 'decision', label: 'valid?', x: 140, y: 160 },
      { id: '4', type: 'error', label: '400 Bad Request', x: 330, y: 160 },
      { id: '5', type: 'function', label: 'authenticate(headers)', x: 140, y: 240 },
      { id: '6', type: 'decision', label: 'authorized?', x: 140, y: 310 },
      { id: '7', type: 'error', label: '401 Unauthorized', x: 330, y: 310 },
      { id: '8', type: 'function', label: 'processData(data)', x: 140, y: 390 },
      { id: '9', type: 'io', label: 'saveToDatabase(result)', x: 140, y: 460 },
      { id: '10', type: 'end', label: '200 OK + response', x: 140, y: 530 },
    ],
    connections: [['1','2'],['2','3'],['3','4'],['3','5'],['5','6'],['6','7'],['6','8'],['8','9'],['9','10']],
    complexity: 'O(n) linear',
    language: 'javascript',
    insight: 'sequential validation pipeline with error handling'
  }
};

// ── State ──
let currentFlow = null;
let selectedNode = null;

// ── Helpers ──
function loadSample(name) {
  document.getElementById('codeInput').value = samples[name];
  updateCharCount();
}

function updateCharCount() {
  const code = document.getElementById('codeInput').value;
  document.getElementById('charCount').textContent = code.length + ' chars';
}

document.getElementById('codeInput').addEventListener('input', updateCharCount);

// ── Analyze ──
function analyzeCode() {
  const code = document.getElementById('codeInput').value.trim();
  if (!code) return;

  const btn = document.querySelector('.btn-analyze');
  const btnText = btn.querySelector('.btn-text');
  const btnLoading = btn.querySelector('.btn-loading');
  btnText.style.display = 'none';
  btnLoading.style.display = 'inline-flex';
  btn.disabled = true;

  const lower = code.toLowerCase();
  let key = 'fibonacci';
  if (lower.includes('binary') && lower.includes('search')) key = 'binary';
  else if (lower.includes('request') || lower.includes('handler') || lower.includes('api') || lower.includes('validate')) key = 'api';

  setTimeout(() => {
    currentFlow = flowTemplates[key];
    renderFlow();
    showSummary();
    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';
    btn.disabled = false;
  }, 1000 + Math.random() * 600);
}

// ── Render Flow ──
function renderFlow() {
  const { nodes, connections } = currentFlow;

  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('flowCanvas').style.display = 'block';
  document.getElementById('flowStats').style.display = 'inline';
  document.getElementById('nodeCount').textContent = nodes.length;
  document.getElementById('decisionCount').textContent = nodes.filter(n => n.type === 'decision').length;
  document.getElementById('langStat').textContent = currentFlow.language;

  const nodeW = 160;
  const nodeH = 30;

  let maxX = 0, maxY = 0;
  nodes.forEach(n => {
    maxX = Math.max(maxX, n.x + nodeW + 30);
    maxY = Math.max(maxY, n.y + nodeH + 30);
  });

  const svg = document.getElementById('flowSvg');
  svg.setAttribute('viewBox', `0 0 ${maxX} ${maxY}`);
  svg.style.width = maxX + 'px';
  svg.style.height = maxY + 'px';

  let html = '';

  // Connections
  connections.forEach(([fromId, toId]) => {
    const from = nodes.find(n => n.id === fromId);
    const to = nodes.find(n => n.id === toId);
    if (!from || !to) return;
    const x1 = from.x + nodeW / 2;
    const y1 = from.y + nodeH;
    const x2 = to.x + nodeW / 2;
    const y2 = to.y;
    const midY = (y1 + y2) / 2;
    html += `<path d="M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}" fill="none" stroke="#2a2a2a" stroke-width="1.5" data-from="${fromId}" data-to="${toId}"/>`;
    html += `<polygon points="${x2-3} ${y2-5}, ${x2+3} ${y2-5}, ${x2} ${y2-1}" fill="#2a2a2a"/>`;
  });

  // Nodes
  const typeColors = {
    start:   { fill: '#111111', stroke: '#4ade80', text: '#4ade80' },
    end:     { fill: '#111111', stroke: '#f87171', text: '#f87171' },
    process: { fill: '#111111', stroke: '#a78bfa', text: '#a78bfa' },
    decision:{ fill: '#111111', stroke: '#fbbf24', text: '#fbbf24' },
    io:      { fill: '#111111', stroke: '#60a5fa', text: '#60a5fa' },
    loop:    { fill: '#111111', stroke: '#f472b6', text: '#f472b6' },
    function:{ fill: '#111111', stroke: '#22d3ee', text: '#22d3ee' },
    error:   { fill: '#111111', stroke: '#f87171', text: '#f87171' },
  };

  nodes.forEach(node => {
    const c = typeColors[node.type] || typeColors.process;
    const label = node.label.length > 22 ? node.label.substring(0, 22) + '…' : node.label;
    html += `<g class="flow-node" data-id="${node.id}" onclick="selectNode('${node.id}')">`;
    html += `<rect x="${node.x}" y="${node.y}" width="${nodeW}" height="${nodeH}" rx="4" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.5"/>`;
    html += `<text x="${node.x + nodeW/2}" y="${node.y + nodeH/2 + 1}" text-anchor="middle" dominant-baseline="middle" fill="${c.text}" font-size="10" font-family="'Space Mono', monospace" font-weight="700">${escHtml(label)}</text>`;
    html += `</g>`;
  });

  svg.innerHTML = html;
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── Select Node ──
function selectNode(id) {
  selectedNode = id;
  const node = currentFlow.nodes.find(n => n.id === id);
  if (!node) return;

  const colors = {
    start: '#4ade80', end: '#f87171', process: '#a78bfa',
    decision: '#fbbf24', io: '#60a5fa', loop: '#f472b6',
    function: '#22d3ee', error: '#f87171'
  };

  document.querySelectorAll('.flow-node').forEach(el => {
    const rect = el.querySelector('rect');
    const n = currentFlow.nodes.find(nn => nn.id === el.dataset.id);
    if (el.dataset.id === id) {
      rect.setAttribute('stroke-width', '2.5');
      rect.setAttribute('stroke', '#e8e8e8');
    } else {
      rect.setAttribute('stroke-width', '1.5');
      rect.setAttribute('stroke', colors[n.type] || '#a78bfa');
    }
  });

  document.querySelectorAll('#flowSvg path').forEach(p => {
    if (p.dataset.from === id || p.dataset.to === id) {
      p.setAttribute('stroke', '#e8e8e8');
      p.setAttribute('stroke-width', '2');
    } else {
      p.setAttribute('stroke', '#2a2a2a');
      p.setAttribute('stroke-width', '1.5');
    }
  });

  const detail = document.getElementById('nodeDetail');
  detail.style.display = 'block';

  const typeLabels = {
    start: 'entry point', end: 'termination', process: 'process',
    decision: 'decision', io: 'input/output', loop: 'loop',
    function: 'function call', error: 'error handler'
  };

  document.getElementById('detailType').textContent = typeLabels[node.type] || node.type;
  document.getElementById('detailLabel').textContent = node.label;

  const connDiv = document.getElementById('detailConn');
  connDiv.innerHTML = '';
  const nextIds = currentFlow.connections.filter(c => c[0] === id).map(c => c[1]);
  nextIds.forEach(nid => {
    const n = currentFlow.nodes.find(nn => nn.id === nid);
    if (n) {
      const a = document.createElement('a');
      a.className = 'conn-link';
      a.textContent = '→ ' + n.label;
      a.onclick = () => selectNode(nid);
      connDiv.appendChild(a);
    }
  });
  if (!nextIds.length) {
    connDiv.innerHTML = '<span style="font-size:11px;color:#555">end of flow</span>';
  }
}

function closeDetail() {
  document.getElementById('nodeDetail').style.display = 'none';
  selectedNode = null;
  const colors = {
    start: '#4ade80', end: '#f87171', process: '#a78bfa',
    decision: '#fbbf24', io: '#60a5fa', loop: '#f472b6',
    function: '#22d3ee', error: '#f87171'
  };
  document.querySelectorAll('.flow-node rect').forEach(rect => {
    const n = currentFlow.nodes.find(nn => nn.id === rect.parentElement.dataset.id);
    rect.setAttribute('stroke-width', '1.5');
    rect.setAttribute('stroke', colors[n.type] || '#a78bfa');
  });
  document.querySelectorAll('#flowSvg path').forEach(p => {
    p.setAttribute('stroke', '#2a2a2a');
    p.setAttribute('stroke-width', '1.5');
  });
}

function showSummary() {
  document.getElementById('summaryBar').style.display = 'flex';
  document.getElementById('complexityVal').textContent = currentFlow.complexity;
  document.getElementById('languageVal').textContent = currentFlow.language;
  document.getElementById('insightVal').textContent = currentFlow.insight;
}

// Keyboard shortcut for analyze
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    e.preventDefault();
    analyzeCode();
  }
});
