module.exports = (sequelize, Sequelize) => {
    const ItemCompra = sequelize.define('itemcompra',{
        quantidade:{
            type: Sequelize.INTEGER,
            allowNull: false
        },
            valor_unitario:{
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false
        },
        valor_total:{
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false
        }
    });
    return ItemCompra;
}