const Sequelize = require ('sequelize');
const sequelize = new Sequelize('web2_db','postgres','postgres',
      { host: 'localhost', dialect: 'postgres'}) ;
module.exports = sequelize ;
