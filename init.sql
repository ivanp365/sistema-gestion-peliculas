CREATE DATABASE IF NOT EXISTS proy CHARACTER SET utf8 COLLATE utf8_general_ci;
USE proy;

CREATE TABLE IF NOT EXISTS categorias (
  id_categoria INT PRIMARY KEY AUTO_INCREMENT,
  nombre_categoria VARCHAR(100) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS peliculas (
  codigo VARCHAR(20) PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  detalle TEXT,
  id_categoria INT NOT NULL,
  FOREIGN KEY (id_categoria) REFERENCES categorias(id_categoria) 
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- Insertar categorías de ejemplo
INSERT INTO categorias (nombre_categoria) VALUES 
('Acción'), ('Terror'), ('Comedia'), ('Drama'), 
('Ciencia Ficción'), ('Animación'), ('Romance')
ON DUPLICATE KEY UPDATE nombre_categoria = VALUES(nombre_categoria);