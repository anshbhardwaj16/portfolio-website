const STAGES = [
  {
    tag: 'STAGE 01 · DETECTION',
    heading: 'Continuous DAG Health & SLA Monitoring',
    copy: 'Python monitoring services poll Airflow REST APIs and metadata tables across ~800 production DAGs, detecting task failures, upstream dependency stalls, and SLA breaches in near real time.',
    output: 'Structured failure event + DAG run context',
    impact: 'Eliminates manual alert polling across 800 DAGs'
  },
  {
    tag: 'STAGE 02 · CONTEXT ENRICHMENT',
    heading: 'Metadata & Log Context Extraction',
    copy: 'Automatically pulls task execution logs, recent runtime trends, upstream/downstream dependency state, and historical failure patterns from the Airflow metadata database.',
    output: 'Normalized diagnostic payload for triage',
    impact: 'Cuts manual log-hunting time to zero'
  },
  {
    tag: 'STAGE 03 · AGENTIC TRIAGE',
    heading: 'LLM Root-Cause Classification',
    copy: 'Evaluates failure signatures against known transient vs. structural error classes, determining eligibility for safe automated remediation versus human escalation.',
    output: 'Actionable remediation plan + confidence gate',
    impact: '90% recovery rate (18 of 20 eligible failures)'
  },
  {
    tag: 'STAGE 04 · REMEDIATION',
    heading: 'ServiceNow, Power Automate & Auto-Recovery',
    copy: 'Triggers automated task/DAG recovery workflows and updates ServiceNow incident records via Power Automate, keeping audit trails complete.',
    output: 'Restored pipeline + closed-loop incident ticket',
    impact: 'MTTR reduced from 40–60 min to ~5 min'
  }
];

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-label');

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('ab-portfolio-theme', theme);
  if (themeLabel) {
    themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }
}

const savedTheme = localStorage.getItem('ab-portfolio-theme');
if (savedTheme === 'dark' || savedTheme === 'light') {
  setTheme(savedTheme);
}

themeToggle?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// Mobile menu drawer
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

document.querySelectorAll('.drawer-link').forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer?.classList.remove('open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
  });
});

// Interactive Pipeline Stepper
const stepBtns = document.querySelectorAll('.step-btn');
const stageTag = document.getElementById('stage-tag');
const stageHeading = document.getElementById('stage-heading');
const stageCopy = document.getElementById('stage-copy');
const stageOutput = document.getElementById('stage-output');
const stageImpact = document.getElementById('stage-impact');

stepBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.getAttribute('data-stage'));
    const data = STAGES[idx];
    if (!data) return;

    stepBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    if (stageTag) stageTag.textContent = data.tag;
    if (stageHeading) stageHeading.textContent = data.heading;
    if (stageCopy) stageCopy.textContent = data.copy;
    if (stageOutput) stageOutput.textContent = data.output;
    if (stageImpact) stageImpact.textContent = data.impact;
  });
});

// Copy email button + toast
const copyBtn = document.getElementById('copy-email-btn');
const toast = document.getElementById('toast');
let toastTimer;

copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('anshbhardwaj16@gmail.com');
  } catch {
    // Fallback ignored if clipboard permission unavailable
  }
  if (toast) {
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
});

// Interactive Airflow DAG Execution Visualizer
const dagWidget = document.getElementById('dag-widget');
const dagNodes = document.querySelectorAll('#dag-nodes .dag-node');
const dagStatus = document.getElementById('dag-status');
const dagStatusText = document.getElementById('dag-status-text');
let dagTimers = [];

function runDagAnimation() {
  dagTimers.forEach((t) => clearTimeout(t));
  dagTimers = [];

  dagNodes.forEach((n) => n.classList.remove('running', 'ok'));
  if (dagStatus) dagStatus.setAttribute('data-state', 'running');
  if (dagStatusText) dagStatusText.textContent = 'running';

  dagNodes.forEach((node, idx) => {
    const startTimer = setTimeout(() => {
      node.classList.add('running');
    }, idx * 420);

    const doneTimer = setTimeout(() => {
      node.classList.remove('running');
      node.classList.add('ok');
      if (idx === dagNodes.length - 1) {
        if (dagStatus) dagStatus.setAttribute('data-state', 'success');
        if (dagStatusText) dagStatusText.textContent = 'success';
      }
    }, idx * 420 + 340);

    dagTimers.push(startTimer, doneTimer);
  });
}

if (dagNodes.length > 0) {
  runDagAnimation();
  dagWidget?.addEventListener('click', runDagAnimation);
}
