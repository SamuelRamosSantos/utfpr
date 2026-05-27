const db = require('../config/db_sequelize');
const path = require('path');

module.exports = {
    async getCreate(req, res) {
        try {
            const categorias = await db.Categoria.findAll();

            res.render('receita/receitaCreate', {
                categorias: categorias.map(catg => catg.toJSON())
            });
        } catch (err) {
            console.log(err);
        }
    },

    async postCreate(req, res) {
        try {
            await db.Receita.create(req.body);
            res.redirect('/home');
        } catch (err) {
            console.log(err);
        }
    },

    async getList(req, res) {
        try {
            const receitas = await db.Receita.findAll();

            res.render('receita/receitaList', {
                receitas: receitas.map(receita => receita.toJSON())
            });
        } catch (err) {
            console.log(err);
        }
    },

    async getUpdate(req, res) {
        try {
            const categorias = await db.Categoria.findAll();
            const receita = await db.Receita.findByPk(req.params.id);

            res.render('receita/receitaUpdate', {
                receita: receita.dataValues,
                categorias: categorias.map(catg => catg.toJSON())
            });
        } catch (err) {
            console.log(err);
        }
    },

    async postUpdate(req, res) {
        try {
            await db.Receita.update(req.body, {
                where: { id: req.body.id }
            });

            res.redirect('/home');
        } catch (err) {
            console.log(err);
        }
    },

    async getDelete(req, res) {
        try {
            await db.Receita.destroy({
                where: { id: req.params.id }
            });

            res.redirect('/home');
        } catch (err) {
            console.log(err);
        }
    }
};
