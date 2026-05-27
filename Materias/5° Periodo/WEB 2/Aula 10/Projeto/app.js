const routers = require('./routers/route');
const handlebars = require('express-handlebars');
const express = require('express');
const routes = require('./routers/route');

// Configuração do Handlebars
app.engine('handlebars', handlebars.engine({ defaultLayout: 'main' }));
app.set('view engine', 'handlebars');

// Middlewares para leitura de dados de formulários e JSON
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Rotas
app.use(routes);

// Inicialização do servidor
app.listen(8081, function () {
    console.log("Servidor no http://localhost:8081")
});
