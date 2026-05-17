const statusStorageKey = 'kgmRoadmapTopicStatuses';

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

function normalizeTopicName(topicName) {
  return topicName.trim().toLowerCase();
}

function loadSavedStatuses() {
  const raw = localStorage.getItem(statusStorageKey);

  if (!raw) {
    return {};
  }

  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    return {};
  }
}

function persistStatuses(statusMap) {
  localStorage.setItem(statusStorageKey, JSON.stringify(statusMap));
}

function applyStatus(card, status) {
  card.classList.remove('known', 'revision', 'unknown');

  const buttons = card.querySelectorAll('.status-rail button');
  buttons.forEach(function (button) {
    button.classList.remove('active');
  });

  const statusPill = card.querySelector('.status-pill');

  if (!status) {
    statusPill.textContent = 'No status selected';
    return;
  }

  card.classList.add(status);
  const selectedButton = card.querySelector('[data-status="' + status + '"]');

  if (selectedButton) {
    selectedButton.classList.add('active');
  }

  if (status === 'known') {
    statusPill.textContent = 'Status: Known';
  } else if (status === 'revision') {
    statusPill.textContent = 'Status: Need Revision';
  } else {
    statusPill.textContent = 'Status: Unknown';
  }
}

const cards = document.querySelectorAll('.topic-card');
const savedStatuses = loadSavedStatuses();

cards.forEach(function (card) {
  const topicHeading = card.querySelector('h3');
  const topicKey = normalizeTopicName(topicHeading ? topicHeading.textContent : '');
  const railButtons = card.querySelectorAll('.status-rail button');

  railButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const selectedStatus = button.dataset.status || '';
      applyStatus(card, selectedStatus);
      savedStatuses[topicKey] = selectedStatus;
      persistStatuses(savedStatuses);
    });
  });

  const initialStatus = savedStatuses[topicKey];
  if (initialStatus === 'known' || initialStatus === 'revision' || initialStatus === 'unknown') {
    applyStatus(card, initialStatus);
  }
});

// Search Logic
const roadmapSearch = document.getElementById('roadmapSearch');
const topicCards = document.querySelectorAll('.topic-card');

const handleRoadmapSearch = debounce((e) => {
  const query = e.target.value.toLowerCase();
  topicCards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    if (title.includes(query)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}, 500);

if (roadmapSearch) {
  roadmapSearch.addEventListener('input', handleRoadmapSearch);
}
