FROM node:18-bullseye
WORKDIR /workspace

# Enable pnpm via corepack (Node 18 includes corepack)
RUN corepack enable

# Install minimal OS deps
RUN apt-get update && apt-get install -y ca-certificates && rm -rf /var/lib/apt/lists/*

# Default command waits for docker-compose override
CMD ["bash"]
