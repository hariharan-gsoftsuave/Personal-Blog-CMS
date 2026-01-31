FROM node:20-alpine

WORKDIR /app

# Copy package first (for cache)
COPY package*.json ./

RUN npm install

# Copy all remaining files
COPY . .

EXPOSE 4002

CMD ["npm", "start"]
