# Use a slim Node.js image
FROM node:18-alpine

# Set the working directory
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --production

# Copy the rest of the backend code
COPY . .

# Expose the internal port
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]
