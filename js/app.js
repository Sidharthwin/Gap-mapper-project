// Debounce helper
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const navbar = document.querySelector('.navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (navbar && menuToggle && navLinks) {
  menuToggle.addEventListener('click', function () {
    const isOpen = navbar.classList.toggle('nav_open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navbar.classList.remove('nav_open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Hero Search Logic
const heroSearch = document.getElementById('heroSearch');
const subjectCards = document.querySelectorAll('.subject_card');

const handleHeroSearch = debounce((e) => {
  const query = e.target.value.toLowerCase();
  subjectCards.forEach(card => {
    const title = card.querySelector('.subject_title').textContent.toLowerCase();
    const text = card.querySelector('.subject_text').textContent.toLowerCase();
    if (title.includes(query) || text.includes(query)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}, 300);

if (heroSearch) {
  heroSearch.addEventListener('input', handleHeroSearch);
}

const cliInput = document.getElementById('cliInput');
const consoleOutput = document.getElementById('consoleOutput');
const consoleForm = document.getElementById('consoleForm');
const commandChips = document.querySelectorAll('.command_chip');

const storageKey = 'kgmWeakTopics';
let weakTopics = loadWeakTopics();

const roadmapFlow = ['Arrays', 'Linked Lists', 'Recursion', 'Trees', 'Graphs'];

function loadWeakTopics() {
  const saved = localStorage.getItem(storageKey);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function persistWeakTopics() {
  localStorage.setItem(storageKey, JSON.stringify(weakTopics));
}

function appendLine(text, type) {
  if (!consoleOutput) {
    return;
  }

  const line = document.createElement('p');

  if (type === 'command') {
    line.innerHTML = '<span class="prefix">cmd</span> ' + text;
  } else {
    line.innerHTML = text;
  }

  consoleOutput.appendChild(line);
  consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

function normalizeTopic(text) {
  return text.trim().toLowerCase();
}

function getTitleTopic(text) {
  const topicMap = {
    arrays: 'Arrays',
    'linked list': 'Linked Lists',
    'linked lists': 'Linked Lists',
    recursion: 'Recursion',
    trees: 'Trees',
    graphs: 'Graphs'
  };

  return topicMap[normalizeTopic(text)] || '';
}

function handleHelp() {
  appendLine('Commands: <code>help</code>, <code>generate roadmap</code>, <code>weak &lt;topic&gt;</code>, <code>analyze</code>, <code>generate path</code>, <code>clear</code>');
}

function handleGenerateRoadmap() {
  appendLine('<span class="prefix">roadmap</span> ' + roadmapFlow.join(' → '));
}

function handleWeak(command) {
  const topicText = command.replace('weak', '').trim();
  const topic = getTitleTopic(topicText);

  if (!topic) {
    appendLine('Topic unavailable. Try: <code>weak trees</code> or <code>weak recursion</code>.');
    return;
  }

  const normalized = normalizeTopic(topic);

  if (!weakTopics.includes(normalized)) {
    weakTopics.push(normalized);
    persistWeakTopics();
  }

  appendLine('<span class="prefix">tracked</span> Weak topic registered: ' + topic + '.');
}

function handleAnalyze() {
  if (weakTopics.length === 0) {
    appendLine('No weak topics logged. Start with <code>weak &lt;topic&gt;</code>.');
    return;
  }

  weakTopics.forEach(function (topic) {
    const title = getTitleTopic(topic);
    const index = roadmapFlow.findIndex(function (item) {
      return item.toLowerCase() === title.toLowerCase();
    });

    if (index > 0) {
      appendLine('<span class="prefix">analysis</span> ' + title + ' depends on ' + roadmapFlow[index - 1] + '.');
    } else {
      appendLine('<span class="prefix">analysis</span> ' + title + ' is foundational.');
    }
  });
}

function handleGeneratePath() {
  if (weakTopics.length === 0) {
    appendLine('No weak topics available. Run <code>analyze</code> after marking weaknesses.');
    return;
  }

  const ordered = roadmapFlow.filter(function (topic) {
    return weakTopics.includes(topic.toLowerCase());
  });

  appendLine('<span class="prefix">path</span> Revision sequence: ' + ordered.join(' → ') + '.');
}

function handleCommand(commandText) {
  const command = commandText.trim().toLowerCase();

  if (!command) {
    return;
  }

  appendLine(command, 'command');

  if (command === 'help') {
    handleHelp();
    return;
  }

  if (command === 'generate roadmap') {
    handleGenerateRoadmap();
    return;
  }

  if (command.startsWith('weak ')) {
    handleWeak(command);
    return;
  }

  if (command === 'analyze') {
    handleAnalyze();
    return;
  }

  if (command === 'generate path') {
    handleGeneratePath();
    return;
  }

  if (command === 'clear') {
    consoleOutput.innerHTML = '';
    return;
  }

  appendLine('Unknown command. Try <code>help</code>.');
}

if (consoleForm && cliInput) {
  consoleForm.addEventListener('submit', function (event) {
    event.preventDefault();
    handleCommand(cliInput.value);
    cliInput.value = '';
  });
}

commandChips.forEach(function (chip) {
  chip.addEventListener('click', function () {
    const command = chip.getAttribute('data-command') || '';
    if (cliInput) {
      cliInput.value = command;
      cliInput.focus();
    }
    handleCommand(command);
  });
});
