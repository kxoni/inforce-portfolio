## 1. Development Report

- **Main Challenges:**  
  Transitioning from C# console/OOP patterns to dynamic DOM manipulation and keeping the UI synchronized with JavaScript arrays and `localStorage`. Additionally, refactoring the initial single-file prototype into separate HTML, CSS, and JavaScript files required organizing shared state (such as theme switching and mobile navigation) cleanly across three pages[cite: 1, 2].

- **How It Was Solved:**  
  - Separated rendering and persistence into clear functions (`renderGoals()`, `saveGoals()`, `renderProjects()`, `saveProjects()`) so every state change immediately updates both `localStorage` and the DOM[cite: 2].
  - Extracted shared UI behavior into `js/common.js` and split styling into `css/variables.css`, `css/base.css`, and `css/components.css`.
  - Implemented asynchronous `fetch()` calls with `async`/`await` and `try`/`catch` in `js/github.js` to handle loading, empty, and error states cleanly.

- **Future Improvements:**  
  Adding inline editing for existing goals and projects, drag-and-drop reordering, and optional due dates for learning goals[cite: 2].

---

## 2. Tools & AI Usage Disclosure

- **Development & Testing Tools:**  
  Visual Studio Code, Live Server extension, and Google Chrome DevTools (Console, Application/LocalStorage inspector, Network tab, and Device Toolbar for responsive testing)[cite: 2].

- **How AI Tools Were Used:**  
  AI was used as a learning mentor and pair-programming assistant to clarify JavaScript DOM manipulation, `localStorage` patterns, asynchronous `fetch()` error handling, and JavaScript array equivalents to C# LINQ methods (such as `.filter()` for `.Where()` and `.some()` for `.Any()`)[cite: 2].

- **Independent Verification:**  
  Every piece of code was reviewed, understood, and manually tested step by step using Chrome DevTools, `console.log` debugging, edge-case inputs, and `localStorage` resets[cite: 2].

---

## 3. Test Scenarios & Results

### Test 1: Empty Input Validation
- **Expected Result:** Clicking "Add" with an empty input shows a validation alert and does not modify the list[cite: 2].
- **Actual Result:** Alert displayed; no empty item added[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 2: Minimum Length Validation
- **Expected Result:** Submitting text shorter than the minimum length (3 characters for goals, 2 characters for project titles) is rejected with an alert[cite: 2].
- **Actual Result:** Validation alert shown; list remains unchanged[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 3: Duplicate Goal Prevention (Case-Insensitive)
- **Expected Result:** Attempting to add an already existing goal (regardless of letter case) is blocked with an alert[cite: 2].
- **Actual Result:** Alert shown indicating the goal already exists[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 4: Goal Completion & Progress Bar Recalculation
- **Expected Result:** Clicking a goal toggles its completed state, applies strikethrough styling, and recalculates the completion percentage bar[cite: 2].
- **Actual Result:** Goal marked as completed and progress bar percentage updated accurately[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 5: Filtering & Live Search
- **Expected Result:** Filtering goals (`All`, `Active`, `Completed`) and filtering/searching projects (`All`, `C#`, `JavaScript`, `HTML/CSS` + keyword input) updates the displayed cards immediately without page reload[cite: 2].
- **Actual Result:** Lists filter dynamically via `Array.filter()` in real time[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 6: Persistence Across Page Reloads (`localStorage`)
- **Expected Result:** Reloading the browser (`F5`) preserves added/completed/deleted goals, custom projects, and the selected Light/Dark theme[cite: 2].
- **Actual Result:** All data and theme preferences restored accurately from `localStorage`[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 7: Item Deletion & Empty State Handling
- **Expected Result:** Deleting an item prompts for confirmation and removes it; deleting all items shows an empty-state message and resets the goal progress bar to `0%`[cite: 2].
- **Actual Result:** Confirmation dialog works as expected; empty state and `0%` progress displayed when no items remain[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 8: XSS (Cross-Site Scripting) Protection
- **Expected Result:** Entering HTML/script tags (e.g., `<script>alert('test')</script>`) renders as plain escaped text rather than executing JavaScript[cite: 2].
- **Actual Result:** `escapeHTML()` escapes special characters and displays the string safely as plain text[cite: 2].
- **Status:** PASSED[cite: 2]

### Test 9: GitHub REST API Integration & Error Handling
- **Expected Result:** Valid usernames load public repository cards; non-existent usernames show an error message; accounts with no public repositories show an empty-state message.
- **Actual Result:** All three states (data loaded, 404 error box, and empty repository message) render properly.
- **Status:** PASSED

### Test 10: Multi-Page Navigation & Responsive Viewports
- **Expected Result:** All navigation links work across `index.html`, `projects.html`, and `github.html`, and the layout adapts cleanly on desktop (`1280px`), tablet (`768px`), and mobile (`375px`) screens with a working hamburger menu.
- **Actual Result:** Layout and mobile navigation adapt smoothly with no horizontal overflow.
- **Status:** PASSED