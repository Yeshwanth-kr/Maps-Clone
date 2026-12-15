FROM nginx:stable-alpine
RUN apk update && apk upgrade --no-cache && apk add --no-cache "nghttp2-libs>=1.68.1"
COPY . /usr/share/nginx/html
RUN printf 'server {\n\
    listen 80;\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location /.well-known/ {\n\
        default_type application/json;\n\
        add_header Access-Control-Allow-Origin "*";\n\
    }\n\
    location / {\n\
        try_files $uri $uri.html $uri/ =404;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]