//Importa mongoose para conectar mongo
const mongoose = require('mongoose');

//importa dotenv (.env) para leer variables del archivo

require('dotenv').config();

//Funcion que Conecta con la base de datos en la nube
const connectDB = async () =>
    {
        try
        {
            //Intenta conectar con MongoDB Atlas usando la URL del .env
            await mongoose.connect(process.env.MONGODB_URI, {
                useNewUrlPerser: true, //Configuracion para versiones nuevas
                useUnifiedTopology: true //Manejo mejorado de conexiones
            });
            console.log('Conectado a MongoDB Atlas') //Si se conecto
        }catch(error)
        {
            console.error('Error conectando a MongoDB');//Error
            process.exit(1); //Cierra la aplicacion si no puede conectar
        }
    };

    //Exporta la funcion para usarla en otros archivos
    module.exports = connectDB;