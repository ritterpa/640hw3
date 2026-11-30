---
marp: true
html: true
size: 4:3
paginate: true
style: |
  section.small_table table {
    font-size: 22px;
  }
---

<!-- _class: lead -->
<!-- _class: frontpage -->
<!-- _paginate: skip -->

# HW3: One Todo App, Three Ways

JavaScript → TypeScript → React + TypeScript

---

## Goal

1. Understand the course material in **5 High-level Programming Language**.
2. Build the **same Todo app** three times and see what each step adds:
   - **JavaScript**: the working baseline
   - **TypeScript**: type safety
   - **React**: component-based structure

This is a small preview of HW4: same behavior, different implementation.

---

## Course Materials and Examples

Read the lesson, then review and run the provided examples before building your own versions:

- Lesson: [High-Level Programming with JavaScript, TypeScript, and React (Todo App)](https://github.com/nkuase/csc640/blob/main/pdf/2%20High%20level%20languages%20-%20Todo%20app/todo-app.pdf)
- Examples: [JavaScript, TypeScript, and React Todo apps](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app)

The examples are learning references, not files to submit unchanged. Your submitted apps must meet every HW3 requirement below.

---

Notice that HW3 answers will be part of HW5.

---

## Four Assignments (50 points each, 200 total)

| # | Assignment |
|---|---|
| **1** | Understand the course material (written answers) |
| **2** | Todo app in JavaScript |
| **3** | Todo app in TypeScript |
| **4** | Todo app in React + TypeScript |

---

## The Same Behavior in All Three Apps

<!-- _class: small_table -->

| # | Behavior |
|---|---|
| **F1** | Add a todo from an input field |
| **F2** | Display the todo list |
| **F3** | Mark a todo complete or incomplete |
| **F4** | Delete one todo |
| **F5** | Clear all completed todos |

---

Each todo has an `id`, `text`, and `completed` status.

- Do not add an empty or whitespace-only todo.
- **F5 is a required HW3 extension beyond the provided examples.** Add a **Clear Completed** control that removes all completed todos and leaves incomplete todos unchanged.
- Keep todos in memory in an array; persistence (for example, `localStorage` or a database) is not required.

---

## README.md

One `README.md` at the top of your submission. For **each app**:

- where it is (folder)
- prerequisites (for example, Node.js version)
- the commands to install, build, and run it; if an app needs no install or build step, say so
- one screenshot of it working, stored in the corresponding app folder and linked with a relative path

The grader runs your apps **only by following the README**.

---

## Submission

Submit **one zip** on Canvas:

```txt
HW3.zip
├── HW3_rubric.md        (completed self-grading)
├── README.md
├── javascript-todo/     (source files and screenshot)
├── typescript-todo/     (tsconfig.json, source files, and screenshot)
└── react-todo/          (package.json, lockfile, source files, and screenshot)
```

**Do not include** `node_modules/` or build output (`dist/`); the grader builds them from the README (50% points deduction with the inclusion).

---

## Sources and AI

- You may use course examples (such as the Grade example), official documentation, and AI assistance; **cite them in the README**.
- Do not copy other students' work.
- You must be able to explain every line you submit.

Start early; ask questions or visit the professor when something is unclear.
