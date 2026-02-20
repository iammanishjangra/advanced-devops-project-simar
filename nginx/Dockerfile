# Use the official lightweight Nginx image
FROM nginx:alpine

# Remove the default configuration to avoid conflicts
RUN rm /etc/nginx/conf.d/default.conf

# Copy your custom 'default.conf' into the container
# This config handles routing to frontend:80 and backend:3000
COPY default.conf /etc/nginx/conf.d/default.conf

# Expose port 80 for web traffic
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
