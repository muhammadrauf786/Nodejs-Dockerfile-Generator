const fs = require('fs-extra');
const path = require('path');
const inquirer = require('inquirer');

async function writeDockerFiles(dir, dockerfile, dockerignore) {
    const dfPath = path.join(dir, 'Dockerfile');
    const diPath = path.join(dir, '.dockerignore');

    const dfExists = await fs.pathExists(dfPath);
    
    if (dfExists) {
        console.log("⚠️  Warning: A Dockerfile already exists.");
        const { overwrite } = await inquirer.prompt([
            {
                type: 'confirm',
                name: 'overwrite',
                message: 'Do you want to overwrite it?',
                default: false
            }
        ]);

        if (!overwrite) {
            console.log("⛔ Operation cancelled. Existing Dockerfile safe.");
            process.exit(0);
        }
    }

    await fs.writeFile(dfPath, dockerfile.trim(), 'utf8');
    await fs.writeFile(diPath, dockerignore.trim(), 'utf8');
    
    console.log(\`📝 Written Dockerfile to \${dfPath}\`);
    console.log(\`📝 Written .dockerignore to \${diPath}\`);
}

module.exports = { writeDockerFiles };
