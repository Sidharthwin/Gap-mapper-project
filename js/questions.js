/**
 * Infinite Scroll Questions Logic
 */

const questionsGrid = document.getElementById('questionsGrid');
const scrollSentinel = document.getElementById('scrollSentinel');
const questionSearch = document.getElementById('questionSearch');
const diffFilter = document.getElementById('diffFilter');

let page = 1;
let isFetching = false;
let searchQuery = '';
let currentDifficulty = 'all';

const problemPool = [
  { title: "Two Sum", diff: "easy", tags: "Arrays, Hashing" },
  { title: "Valid Parentheses", diff: "easy", tags: "Stack" },
  { title: "Merge Two Sorted Lists", diff: "easy", tags: "Linked List" },
  { title: "Best Time to Buy and Sell Stock", diff: "easy", tags: "Arrays" },
  { title: "Binary Search", diff: "easy", tags: "Binary Search" },
  { title: "Reverse Linked List", diff: "easy", tags: "Linked List" },
  { title: "Container With Most Water", diff: "medium", tags: "Two Pointers" },
  { title: "3Sum", diff: "medium", tags: "Arrays, Two Pointers" },
  { title: "Group Anagrams", diff: "medium", tags: "Hashing" },
  { title: "Longest Substring Without Repeating Characters", diff: "medium", tags: "Sliding Window" },
  { title: "Maximum Subarray", diff: "medium", tags: "Kadane" },
  { title: "Climbing Stairs", diff: "easy", tags: "DP" },
  { title: "Product of Array Except Self", diff: "medium", tags: "Arrays" },
  { title: "Trapping Rain Water", diff: "hard", tags: "Two Pointers, Stack" },
  { title: "Minimum Window Substring", diff: "hard", tags: "Sliding Window" },
  { title: "Word Search", diff: "medium", tags: "Backtracking" },
  { title: "Kth Largest Element in an Array", diff: "medium", tags: "Heap" },
  { title: "Find Median from Data Stream", diff: "hard", tags: "Heap" }
];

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

function loadQuestions(reset = false) {
  if (isFetching) return;
  isFetching = true;

  if (reset) {
    questionsGrid.innerHTML = '';
    page = 1;
  }

  // Simulate API delay
  setTimeout(() => {
    // Filter pool based on search query AND difficulty
    const filteredPool = problemPool.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.tags.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDiff = currentDifficulty === 'all' || p.diff === currentDifficulty;
      return matchesSearch && matchesDiff;
    });

    if (filteredPool.length === 0) {
      if (reset) questionsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No questions found matching your criteria.</p>';
      isFetching = false;
      return;
    }

    // Generate a set of 6 questions
    const count = Math.min(6, filteredPool.length);
    for (let i = 0; i < count; i++) {
      const problem = filteredPool[Math.floor(Math.random() * filteredPool.length)];
      createQuestionCard(problem);
    }
    isFetching = false;
    page++;
  }, 600);
}

function createQuestionCard(p) {
  const card = document.createElement('div');
  card.className = 'q_card';
  card.innerHTML = `
    <div class="q_meta">
      <span class="q_diff ${p.diff}">${p.diff}</span>
      <span class="q_tags">${p.tags}</span>
    </div>
    <h3>${p.title}</h3>
    <div class="q_footer">
      <button class="btn_solve_full">Solve Challenge</button>
    </div>
  `;
  questionsGrid.appendChild(card);
}

const handleSearch = debounce((e) => {
  searchQuery = e.target.value;
  loadQuestions(true);
}, 400);

if (questionSearch) {
  questionSearch.addEventListener('input', handleSearch);
}

if (diffFilter) {
  diffFilter.addEventListener('change', (e) => {
    currentDifficulty = e.target.value;
    loadQuestions(true);
  });
}

const scrollObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !isFetching && searchQuery === '' && currentDifficulty === 'all') {
    loadQuestions();
  }
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  loadQuestions(); // Initial load
  scrollObserver.observe(scrollSentinel);
});
