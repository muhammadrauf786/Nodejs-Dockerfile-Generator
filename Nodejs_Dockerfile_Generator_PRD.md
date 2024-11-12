# Product Requirements Document (PRD)

**Project Title:** Node.js Dockerfile Generator
**Category:** Full Stack Cloud & DevOps
**Target Audience:** Backend Developers.

## 1. Executive Summary & Objective
Writing an optimized Dockerfile takes specific expertise. The "Node.js Dockerfile Generator" is a CLI tool that scans a repository's `package.json` to detect dependencies (like `prisma` or `sharp` which require native C++ bindings). The AI generates a multi-stage Dockerfile optimized for a tiny image size, caching layers correctly, and creating a `.dockerignore` file.

## 2. Core Features & Capabilities
- **Repository Scanning:** Reads `package.json` dependencies and `scripts` to understand the build step.
- **Multi-Stage Generation:** Prompts the LLM to write a 2-stage Dockerfile (Builder stage and Production stage) using Alpine Linux to save space.
- **Automated File Creation:** Generates both `Dockerfile` and `.dockerignore` in the root directory.

## 3. Technical Specifications & Architecture
- **Language:** Node.js (JavaScript).
- **Paradigm:** Developer Tooling.
- **Dependencies:** `openai`, `fs-extra`, `inquirer`.

### 3.1 Required Directory Structure
```text
Nodejs_Dockerfile_Generator/
├── Nodejs_Dockerfile_Generator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── dep_scanner.js
│   ├── ai_docker.js
│   └── file_writer.js
└── tests/
    └── docker.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Containerization Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Node Dockerfile Generator`.
  - **Commit 2:** Message: `Add package.json dependency scanning logic`.
  - **Commit 3:** Message: `Add LLM multi-stage Dockerfile generation and file writing`.

## 5. Security & Edge Cases
- **Root User Prevention:** A common Docker security flaw is running the Node process as root. The AI prompt MUST explicitly require adding a `USER node` directive at the end of the Dockerfile so the container runs with least-privilege access.
