# Sử dụng bản Slim (Debian) để có sẵn các thư viện hệ thống cần thiết cho Prisma
FROM node:18-slim

# Cài đặt OpenSSL và các thư viện hỗ trợ
RUN apt-get update -y && apt-get install -y openssl libssl-dev

WORKDIR /app

# Copy package.json và cài đặt dependencies
COPY package*.json ./
RUN npm install

# Copy toàn bộ source code
COPY . .

# Generate Prisma Client
RUN npx prisma generate

EXPOSE 3000

# Chỉ start server, các lệnh DB bạn sẽ chạy tay sau để tránh lỗi khởi động
CMD ["npm", "start"]