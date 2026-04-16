FROM oven/bun:latest

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --production

COPY . .

# Create db directory and ensure permissions
RUN mkdir -p db

EXPOSE 8808

CMD ["bun", "src/index.ts"]
