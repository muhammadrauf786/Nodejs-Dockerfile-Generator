# Node.js Dockerfile Generator

A specialized CLI tool for backend developers. Writing optimal Dockerfiles requires knowing about multi-stage builds, caching layers, native dependencies, and security best practices. This tool scans your `package.json`, detects what your Node app actually needs, and generates a production-ready `Dockerfile` and `.dockerignore`.

## Features
- **Smart Dependency Scanning:** Detects native packages (like `prisma` or `sharp`) that might require Python or C++ build tools in the builder stage.
- **Multi-Stage Builds:** Uses a builder stage and a production stage to keep the final image incredibly small.
- **Security-First:** Ensures the final image runs as a non-root `node` user to adhere to security best practices.

## Installation
\`\`\`bash
npm install -g .
\`\`\`

## Usage
Set your `OPENAI_API_KEY` and run the tool in the directory containing your `package.json`:
\`\`\`bash
ai-docker-gen
\`\`\`

**Author:** Muhammad Rauf
