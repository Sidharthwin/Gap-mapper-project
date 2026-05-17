# Knowledge Gap Mapper

A personalized learning platform that helps students identify weak concepts, detect missing prerequisite topics, and generate structured learning paths through interactive roadmaps and command-based analysis.

---

# Problem Statement

Students often struggle to learn effectively not because of a lack of resources, but because they are unaware of the concepts they are missing. This hidden knowledge gap leads to incomplete understanding, inefficient learning patterns, and difficulty in mastering advanced topics.

Knowledge Gap Mapper helps students:

* visualize structured learning roadmaps
* identify weak and unknown topics
* detect missing prerequisite concepts
* generate personalized learning paths

Target Users:

* Students learning Data Structures & Algorithms
* Beginners exploring technical subjects
* Learners preparing for interviews and coding rounds

---

# Live Demo

Deployed Link:
https://gap-mapper-project.vercel.app/

---

# Features

* Interactive Knowledge Console
* Prerequisite-Based Knowledge Gap Detection
* Personalized Learning Path Generation
* Dynamic Roadmap Visualization
* Debounced Intelligent Search
* Weak Topic Tracking
* Persistent User Progress using localStorage
* Command-Based Interaction System

---

# Tech Stack

Frontend:

* HTML
* CSS
* JavaScript

Libraries / Tools:

* Tailwind CSS (used it for the first page but removed it )

Concepts & APIs:

* localStorage API
* DOM Manipulation
* Event Listeners

---

# How to Run Locally

1. Clone the repository

```bash
git clone (https://github.com/Sidharthwin/Gap-mapper-project)
```

2. Navigate into the project folder

```bash
cd project-folder
```

3. Open the project

```bash
Open index.html
```

---

# JavaScript Concepts Used

## fetch + async/await

Used for future extensibility of dynamic topic fetching and API-based learning resources.

---

## Events

Used:

* keydown
* click
* input

Implemented in:

* command console
* search bar
* command suggestion chips
* navbar interactions

---

## Higher Order Functions (HOFs)

Used:

* map()
* filter()
* find()
* includes()
* reduce()
* forEach()

Examples:

* filtering search suggestions
* generating roadmap cards dynamically
* prerequisite analysis
* generating personalized learning paths

---

## Error Handling

Implemented using:

* try/catch blocks
* localStorage validation
* null checks for DOM elements

Handled:

* corrupted localStorage data
* missing DOM elements
* invalid console commands

---

## Bonus Topics Implemented

* Debouncing
* Dynamic Rendering
* localStorage Persistence
* Command-Based UI Interaction
* Prerequisite Dependency Mapping

---

# Team Members

* Sidharth Mishra — UI/UX Design + Frontend Layout + localStorage + Debouncing
* Saurabh Kumar — Console Interaction + JavaScript Logic + knowledge gap detection feature 
* Shubhangi Kumari — compiler integration and its design and help in local storage
* Parijat Chakraborty — quetions.html page and infinite scroll feature

---

# Future Improvements

* Enhance the overall UI/UX experience with smoother interactions and advanced visual design
* Rebuild the platform using React for better scalability and component-based architecture
* Add deeper prerequisite dependency analysis with multi-level concept mapping
* Integrate real learning APIs such as LeetCode, FreeCodeCamp, and YouTube resources
* Add authentication and personalized student dashboards
* Implement AI-powered topic recommendations and adaptive learning paths
* Expand support for multiple technical subjects beyond DSA
* Add progress analytics, quizzes, and real-time performance tracking
