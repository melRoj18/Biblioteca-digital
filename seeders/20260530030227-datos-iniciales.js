'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('autores', [
      { nombre: 'Gabriel', apellido: 'García Márquez', nacionalidad: 'Colombiano', createdAt: now, updatedAt: now },
      { nombre: 'Jorge Luis', apellido: 'Borges', nacionalidad: 'Argentino', createdAt: now, updatedAt: now },
      { nombre: 'Isabel', apellido: 'Allende', nacionalidad: 'Chilena', createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('libros', [
      { titulo: 'Cien años de soledad', isbn: '978-0-06-088328-7', anio_publicacion: 1967, copias_disponibles: 3, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'El amor en los tiempos del cólera', isbn: '978-0-14-028708-1', anio_publicacion: 1985, copias_disponibles: 2, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'Ficciones', isbn: '978-0-8021-3030-7', anio_publicacion: 1944, copias_disponibles: 4, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'El Aleph', isbn: '978-0-14-028680-0', anio_publicacion: 1949, copias_disponibles: 2, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'La casa de los espíritus', isbn: '978-1-5011-1316-0', anio_publicacion: 1982, copias_disponibles: 3, activo: true, createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('libro_autores', [
      { libro_id: 1, autor_id: 1, createdAt: now, updatedAt: now },
      { libro_id: 2, autor_id: 1, createdAt: now, updatedAt: now },
      { libro_id: 3, autor_id: 2, createdAt: now, updatedAt: now },
      { libro_id: 4, autor_id: 2, createdAt: now, updatedAt: now },
      { libro_id: 5, autor_id: 3, createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('usuarios', [
      { nombre: 'Ana López', email: 'ana.lopez@email.com', activo: true, createdAt: now, updatedAt: now },
      { nombre: 'Carlos Méndez', email: 'carlos.mendez@email.com', activo: true, createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('prestamos', [
      {
        libro_id: 1,
        usuario_id: 1,
        fecha_prestamo: now,
        fecha_devolucion_esp: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
        fecha_devolucion_real: null,
        createdAt: now,
        updatedAt: now
      },
      {
        libro_id: 3,
        usuario_id: 2,
        fecha_prestamo: now,
        fecha_devolucion_esp: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
        fecha_devolucion_real: null,
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('prestamos', null, {});
    await queryInterface.bulkDelete('libro_autores', null, {});
    await queryInterface.bulkDelete('usuarios', null, {});
    await queryInterface.bulkDelete('libros', null, {});
    await queryInterface.bulkDelete('autores', null, {});
  }
};
