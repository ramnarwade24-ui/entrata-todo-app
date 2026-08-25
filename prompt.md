# AI Coding Challenge — Task 1: Todo App

## Purpose

This file documents the AI prompts used during development of Task 1 — Todo App.

The goal was to build a user-friendly Todo application that supports adding, editing, deleting, completing, filtering, and persisting tasks using browser localStorage.

---

## Prompt 1 — Initial Todo App Implementation

```text
I am building TASK 1 of an AI Coding Challenge.

Build a production-quality Todo application using:

- React
- TypeScript
- Vite
- CSS
- Browser localStorage
- Vitest
- React Testing Library

The application must allow users to:

1. Add tasks.
2. Edit tasks inline.
3. Delete tasks.
4. Mark tasks as completed.
5. Mark completed tasks as active again.
6. Filter tasks using:
   - All
   - Active
   - Completed
7. Persist tasks using browser localStorage.
8. Restore tasks after refreshing or reopening the browser.
9. Work well on desktop and mobile.
10. Provide a clean and intuitive UI for first-time users.

Task data should contain:

- id
- text
- completed
- createdAt

Add validation for empty or whitespace-only tasks.

For editing:
- Support inline editing.
- Allow Save and Cancel.
- Enter should save.
- Escape should cancel.
- Empty edited tasks should be rejected.

For deletion:
- Remove the task immediately.
- Persist the change.

For completion:
- Allow completed/incomplete state changes.
- Persist the new state.

Implement the filters:

- All
- Active
- Completed

Use a clean component structure and keep localStorage logic separate from UI components.

Handle:
- Missing localStorage data.
- Malformed localStorage JSON.
- localStorage write failures.
- Invalid user input.

Create:
- README.md
- prompt.md
- .gitignore
- .env.example
- tests

Use Vitest and React Testing Library for behavior-focused tests.

Keep the project simple enough to explain during a live technical interview.

After implementation, run tests, lint, and production build and fix any issues.
```

---

## Prompt 2 — Review the Todo Requirements

```text
Review the Todo application against the original Task 1 requirements.

Check that the application supports:

- Add
- Edit
- Save edit
- Cancel edit
- Delete
- Complete/incomplete
- All filter
- Active filter
- Completed filter
- localStorage persistence
- Responsive UI
- Accessible controls

Identify any missing functionality or incorrect behavior.

Do not add unnecessary features.

Fix only issues that are required or materially improve the quality of the implementation.
```

---

## Prompt 3 — LocalStorage and Error Handling

```text
Review the Todo application's localStorage implementation.

Ensure that:

1. Tasks are loaded when the application starts.
2. Tasks are saved whenever the task state changes.
3. Tasks survive browser refresh.
4. Malformed localStorage JSON does not crash the application.
5. localStorage write failures do not crash the application.
6. Invalid task input is handled gracefully.

Keep localStorage logic centralized in a storage utility.

Avoid creating an effect-driven render loop.

Add tests for malformed storage data and storage write failures.
```

---

## Prompt 4 — Editing and Validation

```text
Review the inline editing behavior.

Ensure:

- Edit preserves the existing task ID.
- Empty edited tasks are rejected.
- Save updates the existing task.
- Cancel restores the original task text.
- Enter saves the edit.
- Escape cancels the edit.
- Blank edits remain in edit mode instead of creating invalid tasks.

Add or update tests for these behaviors.
```

---

## Prompt 5 — Filtering

```text
Review the Todo filtering implementation.

The application must provide exactly these filters:

- All
- Active
- Completed

Verify:

All shows every task.

Active shows only incomplete tasks.

Completed shows only completed tasks.

Make the selected filter visually obvious.

Do not change any unrelated functionality.
```

---

## Prompt 6 — Testing

```text
Act as a senior QA engineer.

Create behavior-focused tests for:

1. Adding a task.
2. Rejecting an empty task.
3. Editing a task.
4. Saving an edit.
5. Cancelling an edit.
6. Deleting a task.
7. Completing a task.
8. Making a completed task active again.
9. All filter.
10. Active filter.
11. Completed filter.
12. Loading tasks from localStorage.
13. Persisting task changes.
14. Handling malformed localStorage data.
15. Handling localStorage write failures.

Use Vitest and React Testing Library.

Tests should verify user-visible behavior rather than implementation details.
```

---

## Prompt 7 — Test Configuration and Debugging

```text
Review the Vitest configuration and test setup.

The tests must run correctly without unnecessary React plugin/type conflicts.

Fix any test collection or environment issues.

Use Vitest-supported test APIs and appropriate TypeScript configuration.

Keep the test setup simple.

After making the changes:

- Run the complete test suite.
- Fix any failing tests.
- Do not weaken tests just to make them pass.
```

---

## Prompt 8 — Accessibility and UI Review

```text
Review the Todo application's UI and accessibility.

Check:

- Semantic HTML.
- Accessible labels.
- Accessible buttons.
- Keyboard navigation.
- Visible focus states.
- Clear completed-task styling.
- Responsive behavior on mobile and desktop.
- Clear empty states.
- Clear validation messages.

Do not introduce unnecessary dependencies or features.

Keep the existing functionality unchanged.
```

---

## Prompt 9 — Final Code Review

```text
Perform a production-quality review of the Todo application.

Check:

- TypeScript quality.
- Component responsibilities.
- State management.
- localStorage handling.
- Error handling.
- Accessibility.
- Responsive UI.
- Test coverage.
- ESLint issues.
- Build issues.
- Duplicated logic.
- Unnecessary dependencies.

Make only changes that materially improve correctness, maintainability, or usability.

Keep the implementation simple enough to explain during a live technical evaluation.
```

---

## Prompt 10 — Final Validation

```text
Perform the final validation of Task 1.

Run:

npm test
npm run lint
npm run build

Verify:

- All tests pass.
- ESLint passes.
- Production build succeeds.
- Add works.
- Edit works.
- Save works.
- Cancel works.
- Delete works.
- Complete/incomplete works.
- All filter works.
- Active filter works.
- Completed filter works.
- localStorage persistence works after refresh.
- Malformed localStorage does not crash the application.
- localStorage write failures do not crash the application.

Do not add unnecessary functionality.

Provide a final summary of:
1. Tests passed.
2. Lint result.
3. Build result.
4. Important edge cases handled.
5. Files created or modified.
```

---

## Manual Validation Prompt

```text
Review the final Todo application as if you were evaluating it for the AI Coding Challenge.

Verify the following user flow:

1. Add "Buy groceries".
2. Add another task.
3. Complete "Buy groceries".
4. Select Active and verify only incomplete tasks appear.
5. Select Completed and verify only completed tasks appear.
6. Select All and verify all tasks appear.
7. Edit a task and save it.
8. Edit a task and cancel the edit.
9. Delete a task.
10. Refresh the browser.
11. Verify remaining tasks and their completed/active status are preserved.

Confirm whether the implementation satisfies the Task 1 requirements without adding functionality that was not requested.
```

---

## Development Process

The development process followed:

```text
Requirements
     ↓
MVP implementation
     ↓
Add/Edit/Delete
     ↓
Complete/Incomplete
     ↓
Filtering
     ↓
localStorage persistence
     ↓
Validation & error handling
     ↓
Accessibility & responsive UI
     ↓
Automated testing
     ↓
Debugging test configuration
     ↓
Final validation
```

## Final Validation

The completed Todo application was validated using:

```text
npm test
npm run lint
npm run build
```

The final implementation was also manually checked for:

* Task creation.
* Task editing.
* Task deletion.
* Completion/incomplete status.
* All/Active/Completed filtering.
* localStorage persistence after browser refresh.
* Invalid input handling.
* Malformed localStorage handling.
* localStorage write failure handling.

## Key Design Decisions

### Component Separation

The application separates the form, task item, task list, filter controls, and empty state into focused components.

### State Management

Todo state is handled through a dedicated hook so UI components remain focused on presentation and user interaction.

### Storage Separation

localStorage operations are isolated in a storage utility rather than being distributed throughout the UI components.

### Testing

Tests focus on observable user behavior instead of implementation details.

### Simplicity

Only functionality required for the Todo challenge was implemented. Unnecessary features and dependencies were avoided.
