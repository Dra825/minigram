FROM node:24.21-alpine3.24

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY . .

RUN npm ci && npm run build --prod && npm install http-server -g

EXPOSE 4200

CMD http-server dist/frontend/browser -p 4200 -a 0.0.0.0