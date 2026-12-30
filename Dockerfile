# Keep this version equal to @playwright/test in package-lock.json.
ARG PW_VERSION=1.62.1
FROM mcr.microsoft.com/playwright:v${PW_VERSION}-noble
ARG PW_VERSION

WORKDIR /work
ENV CI=true

# This layer can be reused after changes to specs or page objects.
COPY package.json package-lock.json ./
RUN npm ci --include=dev 

# Only the paths allowed by .dockerignore can enter this image.
COPY playwright.config.ts playwright.docker.config.ts tsconfig.json ./
COPY src/ ./src/
COPY test-data/ ./test-data/
COPY tests/ ./tests/

# Arguments after the image name go directly to the local Playwright CLI.
ENTRYPOINT ["./node_modules/.bin/playwright", "test", "--config=playwright.docker.config.ts"]
