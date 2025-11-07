//Middleware = funcion que se ejecuta Antes de llegar a las rutas
//Lauti gay

const authMiddleware = (req, res, next) =>
    {
        //Verifica si existe sesion
        if(req.session && req.session.usuario === 'Existe')
            {
                return next();
            }
            //Si no esta logeado, va al login
            res.redirect('/login');

    };

    module.exports = authMiddleware;