const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock',
});

async function generateDockerConfig(pkgInfo) {
    console.log("🧠 Generating Multi-stage Dockerfile via AI...");

    if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
        return {
            dockerfile: \`# Build Stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production Stage
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
# Security constraint
USER node
CMD ["npm", "start"]\`,
            dockerignore: \`node_modules
.git
.env
Dockerfile
.dockerignore
dist
build\`
        };
    }

    const systemPrompt = \`You are a Senior DevOps Engineer.
    The user will provide information about a Node.js project's dependencies and scripts.
    You must output a highly optimized Multi-Stage Dockerfile (Alpine Linux) and a .dockerignore file.
    
    CRITICAL SECURITY RULE: The final production stage MUST include 'USER node' at the end to prevent running as root.
    
    OUTPUT JSON FORMAT EXACTLY:
    {
      "dockerfile": "raw string of Dockerfile",
      "dockerignore": "raw string of .dockerignore"
    }\`;

    const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        response_format: { type: "json_object" },
        messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: JSON.stringify(pkgInfo) }
        ],
        temperature: 0.1,
    });

    const content = response.choices[0].message.content || '{}';
    return JSON.parse(content);
}

module.exports = { generateDockerConfig };
