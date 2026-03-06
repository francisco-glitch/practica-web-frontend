# Etapa 1: Construcción
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build --configuration=production

# Etapa 2: Servidor Nginx (Esta es la que queda "viva")
FROM nginx:stable-alpine
# Limpieza de seguridad
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist/PracticaWebFrontEnd/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Nginx no necesita correr como root (Punto extra de seguridad)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
