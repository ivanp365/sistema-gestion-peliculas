FROM php:8.2-apache

# Instalamos la extensión mysqli para que PHP reconozca la función mysqli_connect
RUN docker-php-ext-install mysqli && docker-php-ext-enable mysqli

# Copiamos tu proyecto
COPY . /var/www/html/