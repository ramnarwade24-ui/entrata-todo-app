# Daymark Todo

A small, focused todo app built for the browser. Daymark keeps the interaction model simple: capture a task, move it forward, and keep the list available after a refresh.

## Features

- Add, edit, cancel, complete, and delete tasks
- All, active, and completed filters
- Local browser persistence with malformed-data and write-failure handling
- Responsive, keyboard-friendly interface with semantic labels and visible focus states
- Component and utility tests with Vitest and React Testing Library

## Tech Stack

React, TypeScript, Vite, CSS, Vitest, and React Testing Library. No runtime UI libraries are required.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build with `npm run build`; lint with `npm run lint`; run tests with `npm test`.

## Structure

- `src/components`: focused form, list, item, filter, and empty-state UI
- `src/hooks/useTodos.ts`: state transitions and persistence boundary
- `src/utils`: storage validation and todo filtering/creation
- `src/types`: shared domain types
- `tests`: behavior-focused component tests

## Design Choices

Todo state lives in one hook so components stay presentational and every mutation follows the same path. Storage is centralized in `storage.ts`, which validates parsed records and catches browser storage failures. IDs use `crypto.randomUUID()` and creation time is retained for future sorting or history features.

The UI uses a warm paper palette with green progress cues and orange action accents. Status is communicated by both checkbox state and strike-through, rather than color alone. Inline editing supports save, cancel, Enter, and Escape.

## Error Handling and Trade-offs

Blank input is rejected with inline feedback. Invalid stored JSON or invalid stored records resolve to an empty list instead of crashing. Storage write failures leave the in-memory app usable and show a non-technical status message. The app intentionally does not add authentication, synchronization, due dates, drag-and-drop ordering, or a state library; those would be sensible next steps for a multi-user or team product.

## Future Improvements

Add due dates and priority, undo for deletes, cross-device sync, stronger end-to-end coverage, and an explicit storage migration strategy when the data model evolves.
