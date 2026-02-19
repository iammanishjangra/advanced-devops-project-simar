# Step 1: Use a lightweight Nginx image
FROM nginx:alpine

# Step 2: Copy the static files to the Nginx html directory
COPY index.html /usr/share/nginx/html/index.html
COPY style.css /usr/share/nginx/html/style.css

# Step 3: Expose port 80 for web traffic
EXPOSE 80

# Nginx starts automatically by default
