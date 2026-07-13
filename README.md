# Study List

A small, accessible task manager built with HTML, CSS, and vanilla JavaScript. This repository doubles as a teaching example for one of frontend development’s most important ideas: **the application state is the source of truth, and the interface is a projection of that state**.

## Why this project exists

Beginners often update the DOM directly and lose track of the underlying data. Study List keeps all tasks in an array and follows one predictable loop:

```text
user action → update state → persist state → render interface
```

That small design decision makes filtering, persistence, and future changes easier to reason about.

## Features

- Add, complete, reopen, and delete tasks
- Filter by all, active, or completed
- Persist tasks with `localStorage`
- Clear completed tasks in one action
- Keyboard-friendly controls and screen-reader announcements
- Responsive layout with reduced-motion support
- No build tools or runtime dependencies

## Run locally

Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/moslemajra85/student-todo-list.git
cd student-todo-list
```

For consistent browser behavior, serve it through a local HTTP server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Architecture

The app deliberately avoids a framework so the core browser concepts remain visible.

```mermaid
flowchart LR
    A[User action] --> B[Event handler]
    B --> C[Create next todos array]
    C --> D[Save to localStorage]
    D --> E[Render visible tasks]
    E --> A
```

- `index.html` provides semantic structure and accessible labels.
- `app.js` owns task state, event handling, persistence, and rendering.
- `style.css` provides the responsive visual system.
- `array-state-solution.md` is a step-by-step lesson explaining the state model.

The arrows show the app’s one-way data flow. A user action never becomes a one-off DOM patch; it produces new state and then renders from that state. The limitation is intentional: for a larger application, state and DOM code should be split into modules and covered by automated browser tests.

## Teaching notes

This project can be used to teach:

1. Why application data should not live only in DOM elements
2. How `map`, `filter`, and `find` express state changes
3. How event listeners connect user actions to state updates
4. Why derived data, such as “tasks left,” should be calculated from state
5. How semantic HTML and ARIA live regions improve accessibility
6. Where browser storage can fail and why parsing needs a fallback

See [array-state-solution.md](array-state-solution.md) for the guided lesson.

## Trade-offs and next steps

This is intentionally a small educational project. `localStorage` is synchronous and tied to one browser, and the app has no accounts or server synchronization. Reasonable next steps would be extracting pure state functions for unit testing, adding Playwright accessibility tests, and replacing storage with an API only if multi-device use becomes a real requirement.

## What I learned

- A predictable render loop is easier to extend than scattered DOM mutations.
- Accessibility is part of behavior, not only visual styling.
- Small projects still benefit from explicit trade-offs and documentation.
