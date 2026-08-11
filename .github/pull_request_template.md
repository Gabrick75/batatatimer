---
name: Pull Request
description: Submit a pull request
title: ""
labels: ["pr"]
body:
  - type: markdown
    attributes:
      value: |
        ## Description
        Brief summary of changes.

  - type: checkboxes
    id: checks
    attributes:
      label: Pre-submission Checklist
      options:
        - label: "`npm run build` passes (TypeScript + Vite)"
        - label: "`npm run lint` passes (Oxlint)"
        - label: "Dev server starts without errors (`npm run dev`)"
        - label: "No console errors in browser"
        - label: "Tested in **Dark Mode**"
        - label: "Tested with **Reduced Motion** enabled"
        - label: "Tested keyboard shortcuts (Space, Esc, S, M, F)"
        - label: "Timer accuracy verified (no drift)"
        - label: "Animations are interruptible (grab mid-flight)"

  - type: dropdown
    id: type
    attributes:
      label: Change Type
      options:
        - Bug fix
        - Feature
        - Refactor
        - Performance
        - Accessibility
        - Documentation
        - Chore / Tooling

  - type: textarea
    id: related
    attributes:
      label: Related Issues / PRs
      description: Link issues this PR addresses (e.g., "Fixes #42", "Closes #15")

  - type: textarea
    id: screenshots
    attributes:
      label: Screenshots / Recordings
      description: Drag & drop for UI changes (before/after)

  - type: textarea
    id: notes
    attributes:
      label: Reviewer Notes
      description: Anything reviewers should pay attention to