//libreria de mongo
const mongoose = require('mongoose');

//Estructura de los datos de las mascotas
const mascotasSchema = new mongoose.Schema
    ({
        nombre: {
            type: String, //texto
            required: true //obliga a completar el campo
        },
        especie:{
            type: String,
            required: true,
            enum: ['Perro','Gato','Conejo','Ave','Otro'] //Solo acepta estos valores
        },

        raza: String,
        edad: Number, //campo numerico
        peso: Number,
        antecedentes: String,
        vacunas: [String], //Array de textos
        dolencias: [String],
        archivos: [String],
        fechaCreacion:{
            type: Date,
            default: Date.now //se llena con la fecha actual automaticmante
        }
    });

    //convetir el esquema en un Modelo que se pueda usar en la base de datos
    module.exports = mongoose.model('Mascota', mascotasSchema);
    