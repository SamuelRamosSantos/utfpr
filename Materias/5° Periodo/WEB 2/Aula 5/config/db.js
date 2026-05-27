const Sequelize= require('sequelize');
const sequelize = new Sequelize('web2_db','postgres','postgres',{
    host: 'localhost',
    dialect: 'postgres'
});

var db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.Pessoa = require('../models/pessoa')(sequelize, Sequelize);
db.Compra = require('../models/compra')(sequelize, Sequelize);
db.Produto = require('../models/produto')(sequelize, Sequelize);
db.ItemCompra = require('../models/itemcompra')(sequelize, Sequelize);

db.Pessoa.hasMany(db.Compra);
db.Compra.belongsTo(db.Pessoa);

db.Compra.belongsToMany(db.Produto, { through: db.ItemCompra });
db.Produto.belongsToMany(db.Compra, { through: db.ItemCompra });

module.exports = db;