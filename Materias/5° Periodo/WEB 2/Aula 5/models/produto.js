module.exports = (sequelize,Sequelize) => {
    const produto = sequelize.define('produto',{
        id: {
            type: Sequelize.INTEGER,
            autoIncrement:true,
            allowNull: false,
            primaryKey: true,
        },
        nome: {
            type: Sequelize.STRING,
            alowNull:false
        },
        preco: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false
        }

    });
    return produto;
}