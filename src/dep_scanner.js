const fs = require('fs-extra');
const path = require('path');

async function scanPackageJson(dir) {
    const pkgPath = path.join(dir, 'package.json');
    
    if (!await fs.pathExists(pkgPath)) {
        throw new Error("No package.json found in the current directory.");
    }

    const pkgStr = await fs.readFile(pkgPath, 'utf8');
    const pkg = JSON.parse(pkgStr);

    const deps = Object.keys(pkg.dependencies || {});
    const devDeps = Object.keys(pkg.devDependencies || {});
    
    // Check for native bindings requiring build tools
    const needsBuildTools = deps.some(d => ['prisma', 'sharp', 'bcrypt', 'node-gyp'].includes(d));
    
    // Check for build script
    const hasBuildScript = Boolean(pkg.scripts && pkg.scripts.build);
    
    // Determine start script
    const startScript = pkg.scripts && pkg.scripts.start ? "npm start" : "node index.js";

    console.log(\`🔍 Scanned package.json. Has Build Script: \${hasBuildScript}, Needs Build Tools: \${needsBuildTools}\`);

    return {
        dependencies: deps,
        devDependencies: devDeps,
        needsBuildTools,
        hasBuildScript,
        startScript
    };
}

module.exports = { scanPackageJson };
