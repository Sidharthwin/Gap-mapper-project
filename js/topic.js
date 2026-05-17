/**
 * Topic Workspace Logic
 */

const subtopics = [
  'Prefix Sum',
  'Sliding Window',
  'Two Pointers',
  'Kadane’s Algorithm',
  'Merge Intervals',
  'Binary Search on Arrays',
  'Matrix Problems',
  'Hashing with Arrays'
];

const statusStorageKey = 'kgm_subtopic_statuses';
let statuses = loadStatuses();

function loadStatuses() {
  const saved = localStorage.getItem(statusStorageKey);
  return saved ? JSON.parse(saved) : {};
}

function saveStatus(subtopic, status) {
  statuses[subtopic] = status;
  localStorage.setItem(statusStorageKey, JSON.stringify(statuses));
}

// 1. Initialize Roadmap and Cards
const roadmapFlow = document.getElementById('roadmapFlow');
const subtopicGrid = document.getElementById('subtopicGrid');

function initRoadmap() {
  subtopics.forEach((topic, index) => {
    // Node
    const node = document.createElement('div');
    node.className = `roadmap_node ${index === 0 ? 'active' : ''}`;
    node.textContent = topic;
    roadmapFlow.appendChild(node);

    // Connector
    if (index < subtopics.length - 1) {
      const connector = document.createElement('div');
      connector.className = 'roadmap_connector';
      roadmapFlow.appendChild(connector);
    }

    // Card
    const card = document.createElement('div');
    const currentStatus = statuses[topic] || '';
    card.className = `subtopic_card ${currentStatus}`;
    
    let statusText = 'No status selected';
    if (currentStatus === 'known') statusText = 'Status: Known';
    else if (currentStatus === 'revision') statusText = 'Status: Need Revision';
    else if (currentStatus === 'unknown') statusText = 'Status: Unknown';

    card.innerHTML = `
      <h3>${topic}</h3>
      <div class="status_rail">
        <button data-status="known" class="${currentStatus === 'known' ? 'active' : ''}">Known</button>
        <button data-status="revision" class="${currentStatus === 'revision' ? 'active' : ''}">Revision</button>
        <button data-status="unknown" class="${currentStatus === 'unknown' ? 'active' : ''}">Unknown</button>
      </div>
      <p class="status-pill">${statusText}</p>
    `;
    subtopicGrid.appendChild(card);

    // Card Event Listeners
    const buttons = card.querySelectorAll('button');
    const statusPill = card.querySelector('.status-pill');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedStatus = btn.dataset.status;
        
        // Remove active from all buttons and add to clicked
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update card classes
        card.classList.remove('known', 'revision', 'unknown');
        card.classList.add(selectedStatus);
        
        // Update status pill text
        if (selectedStatus === 'known') statusPill.textContent = 'Status: Known';
        else if (selectedStatus === 'revision') statusPill.textContent = 'Status: Need Revision';
        else if (selectedStatus === 'unknown') statusPill.textContent = 'Status: Unknown';
        
        saveStatus(topic, selectedStatus);
      });
    });
  });
}

// 3. Integrated Compiler (Monaco Editor)
let editor;

function initCompiler() {
  const editorContainer = document.getElementById('editorContainer');
  const compilerOutput = document.getElementById('compilerOutput');
  const runBtn = document.getElementById('runBtn');
  const langSelector = document.getElementById('languageSelector');

  if (!editorContainer || !compilerOutput || !runBtn) return;

  require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs' } });

  require(['vs/editor/editor.main'], function () {
    editor = monaco.editor.create(editorContainer, {
      value: '// Write your solution here\nconsole.log("Hello, Knowledge Gap Mapper!");\n\nfunction solve(arr) {\n  return arr.length;\n}\n\nconsole.log("Result:", solve([1, 2, 3]));',
      language: 'javascript',
      theme: 'vs-dark',
      fontSize: 14,
      minimap: { enabled: false },
      automaticLayout: true
    });
  });

  runBtn.addEventListener('click', () => {
    if (!editor) {
      alert('Editor is still loading...');
      return;
    }

    const code = editor.getValue();
    const lang = langSelector.value;
    
    compilerOutput.innerHTML = '<p class="system_msg">> Running code...</p>';
    
    if (lang === 'javascript') {
      // Real JS execution (safe-ish sandbox)
      executeJavaScript(code);
    } else {
      // Mock Compiler Execution for others
      setTimeout(() => {
        compilerOutput.innerHTML += `<p>> Language: ${lang.toUpperCase()}</p>`;
        compilerOutput.innerHTML += `<p>> Output: [Success] Script executed in mock environment.</p>`;
        compilerOutput.innerHTML += `<p class="system_msg">> Process finished with exit code 0.</p>`;
        compilerOutput.scrollTop = compilerOutput.scrollHeight;
      }, 800);
    }
  });

  function executeJavaScript(code) {
    const logs = [];
    const originalLog = console.log;
    
    // Capture console.log
    console.log = (...args) => {
      logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : a).join(' '));
    };

    try {
      // Create a function to avoid global pollution
      const runner = new Function(code);
      runner();
      
      if (logs.length === 0) {
        compilerOutput.innerHTML += `<p>> (No output)</p>`;
      } else {
        logs.forEach(log => {
          compilerOutput.innerHTML += `<p>> ${log}</p>`;
        });
      }
      compilerOutput.innerHTML += `<p class="system_msg">> Execution successful.</p>`;
    } catch (err) {
      compilerOutput.innerHTML += `<p style="color: #ef4444;">> Error: ${err.message}</p>`;
    } finally {
      // Restore console.log
      console.log = originalLog;
      compilerOutput.scrollTop = compilerOutput.scrollHeight;
    }
  }
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  initRoadmap();
  initCompiler();
});

