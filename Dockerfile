FROM nginx:alpine

# Copy static assets to the Nginx default serving directory
COPY . /usr/share/nginx/html

# Use custom nginx config to disable caching for HTML/CSS/JS
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 inside the container
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
