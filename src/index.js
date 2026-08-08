import express from 'express'

//const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ==========================================
// DATOS DE ESTUDIANTES
// ==========================================
let estudiantes = [
    {
        id: 1,
        nombre: "Ana Martínez",
        carrera: "Ingeniería de Software",
        semestre: 4,
        promedio: 8.9
    },
    {
        id: 2,
        nombre: "Carlos López",
        carrera: "Ciencias de la Computación",
        semestre: 6,
        promedio: 9.2
    },
    {
        id: 3,
        nombre: "Lucía Hernández",
        carrera: "Ciberseguridad",
        semestre: 2,
        promedio: 8.5
    }
];

// ==========================================
// ENDPOINTS 
// ==========================================

// 1. GET ALL - Obtener los estudiantes
app.get('/api/estudiantes', (req, res) => {
    res.status(200).json({
        exito: true,
        total: estudiantes.length,
        datos: estudiantes
    });
});

// 2. GET BY ID - Obtener un estudiante por ID
app.get('/api/estudiantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const estudiante = estudiantes.find(e => e.id === id);

    if (!estudiante) {
        return res.status(404).json({
            exito: false,
            mensaje: `No se encontró el estudiante con el ID ${id}.`
        });
    }

    res.status(200).json({
        exito: true,
        datos: estudiante
    });
});

// 3. POST - Agregar un nuevo estudiante
app.post('/api/estudiantes', (req, res) => {
    const { nombre, carrera, semestre, promedio } = req.body;

    // Validación básica del cuerpo de la petición
    if (!nombre || !carrera || semestre === undefined || promedio === undefined) {
        return res.status(400).json({
            exito: false,
            mensaje: "Faltan campos obligatorios: nombre, carrera, semestre y promedio son requeridos."
        });
    }

    // Generación de un ID incremental simple
    const nuevoId = estudiantes.length > 0 ? Math.max(...estudiantes.map(e => e.id)) + 1 : 1;

    const nuevoEstudiante = {
        id: nuevoId,
        nombre,
        carrera,
        semestre: Number(semestre),
        promedio: Number(promedio)
    };

    estudiantes.push(nuevoEstudiante);

    res.status(201).json({
        exito: true,
        mensaje: "Estudiante creado con éxito.",
        dato: nuevoEstudiante,
        datos: estudiantes
    });
});

// 4. PUT - Actualizar un estudiante existente
app.put('/api/estudiantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = estudiantes.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({
            exito: false,
            mensaje: `No se encontró el estudiante con el ID ${id}.`
        });
    }

    const { nombre, carrera, semestre, promedio } = req.body;

    // Actualizamos únicamente los campos que vengan en la petición
    estudiantes[index] = {
        ...estudiantes[index],
        nombre: nombre || estudiantes[index].nombre,
        carrera: carrera || estudiantes[index].carrera,
        semestre: semestre !== undefined ? Number(semestre) : estudiantes[index].semestre,
        promedio: promedio !== undefined ? Number(promedio) : estudiantes[index].promedio
    };

    res.status(200).json({
        exito: true,
        mensaje: "Estudiante actualizado correctamente.",
        datos: estudiantes[index]
    });
});

// 5. DELETE - Eliminar un estudiante
app.delete('/api/estudiantes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = estudiantes.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({
            exito: false,
            mensaje: `No se encontró el estudiante con el ID ${id}.`
        });
    }

    // Extraemos el estudiante eliminado antes de sacarlo del array
    const estudianteEliminado = estudiantes.splice(index, 1)[0];

    res.status(200).json({
        exito: true,
        mensaje: "Estudiante eliminado correctamente.",
        datos: estudianteEliminado
    });
});

// Ruta raíz opcional para probar el estado del servidor
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: "¡Servidor Fernando Express de Administración de Estudiantes activo!",
        endpoints: "/api/estudiantes"
    });
});

// ==========================================
//  SERVIDOR
// ==========================================
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});