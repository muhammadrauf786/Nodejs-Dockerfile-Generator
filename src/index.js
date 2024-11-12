#!/usr/bin/env node
const { scanPackageJson } = require('./dep_scanner');
const { generateDockerConfig } = require('./ai_docker');
const { writeDockerFiles } = require('./file_writer');

async function main() {
    console.log("🐳 Starting AI Dockerfile Generator...");
    const cwd = process.cwd();

    try {
        // 1. Scan package.json
        const pkgInfo = await scanPackageJson(cwd);
        
        // 2. AI Generation
        const { dockerfile, dockerignore } = await generateDockerConfig(pkgInfo);
        
        // 3. Write Files securely
        await writeDockerFiles(cwd, dockerfile, dockerignore);
        
        console.log("✅ Docker configuration successfully created.");
    } catch (error) {
        console.error("❌ Fatal Error:", error.message);
        process.exit(1);
    }
}

main();
