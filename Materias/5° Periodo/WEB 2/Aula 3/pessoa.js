//Importar o modulo Sequelize
const Sequelize = require('sequelize');

//importa o modulo db, criado no arquivo db.js
const db = require('./db');

/* Criar o objeto pessoa que representa e entidade pessoa que será salva no banco de dados, definindo cada coluna na tabela pessoas que será criada*/
const Pessoa = db.define('pessoa', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,	
    allowNull: false,
    primaryKey: true
  },
  nome: {	
    type: Sequelize.TEXT,
    allowNull: false
  },
  descricao: {
    type: Sequelize.TEXT
  }
});

//Exportar um módulo com o objeto pessoa
module.exports = Pessoa;
