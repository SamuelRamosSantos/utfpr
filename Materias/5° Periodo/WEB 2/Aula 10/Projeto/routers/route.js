const express = require('express');
const db = require('../config/db_sequelize');
const controllerUsuario = require('../controllers/controllerUsuario');
const controllerComentario = require('../controllers/controllerComentario');
const controllerCategoria = require('../controllers/controllerCategoria');
const controllerReceita = require('../controllers/controllerReceita');

const route = express.Router();
/*
db.sequelize.sync ({force:true}).then (() => {
console .log ('{ force:true }');
});
*/
// db.Usuario.create ({ login:'admin',senha:'1234',tipo:1 }) ;

/*
// Resetar banco (cuidado!)
db.sequelize.sync({ force: true }).then(() => {
console.log('{ force: true }');
});
*/

// Usuário padrão
// db.Usuario.create({ login: 'admin', senha: '1234', tipo: 1 });

module.exports = route;

//Home
route.get("/home", function (req, res) { res.render('home') });


// ==================== USUÁRIO ====================
route.get("/", controllerUsuario.getLogin);
route.post("/login", controllerUsuario.postLogin);
route.get("/usuarioCreate", controllerUsuario.getCreate);
route.post("/usuarioCreate", controllerUsuario.postCreate);
route.get("/usuarioList", controllerUsuario.getList);

// ==================== COMENTÁRIO ====================
route.get("/comentarioCreate", controllerComentario.getCreate);
route.post("/comentarioCreate", controllerComentario.postCreate);
route.get("/comentarioList", controllerComentario.getList);

// ==================== CATEGORIA ====================
route.get('/categoriaCreate', controllerCategoria.getCreate);
route.post('/categoriaCreate', controllerCategoria.postCreate);
route.get('/categoriaList', controllerCategoria.getList);
route.get('/categoriaUpdate/:id', controllerCategoria.getUpdate);
route.post('/categoriaUpdate', controllerCategoria.postUpdate);
route.get('/categoriaDelete/:id', controllerCategoria.getDelete);

// ==================== RECEITA ====================
route.get('/receitaCreate', controllerReceita.getCreate);
route.post('/receitaCreate', controllerReceita.postCreate);
route.get('/receitaList', controllerReceita.getList);
route.get('/receitaUpdate/:id', controllerReceita.getUpdate);
route.post('/receitaUpdate', controllerReceita.postUpdate);
route.get('/receitaDelete/:id', controllerReceita.getDelete);
