# Use Node.js image
FROM node:20

# Create app directory inside the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install -g @angular/cli && npm install

# Expose Angular dev server port
EXPOSE 4200

# Default command to run Angular dev server
CMD ["ng", "serve", "--host", "0.0.0.0", "--poll", "2000"]
