const db = require('./config/db');
const path = require('path');
const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

db.sequelize.sync({ force: true }).then(() => {
    console.log('{ force: true }');
});

app.get("/pessoas",async(req, res) => {
    const pessoas = await db.Pessoa.findAll();
    res.json(pessoas);
});

app.get("/produtos", async(req, res) => {
    const produtos = await db.Produto.findAll();
    res.json(produtos);
});

app.get("/cadastro", (req, res) => {
    res.sendFile(path.join(__dirname, "cadastro.html"));
});

app.get("/compra", (req, res) => {
    res.sendFile(path.join(__dirname, "compra.html"));
});

app.post("/cadastrarPessoa", async(req, res) => {
    await db.Pessoa.create({
        nome: req.body.nome
    });
    res.send("Pessoa cadastrada com sucesso!");
});

app.post("/cadastrarProduto", async(req, res) => {
    await db.Produto.create({
        nome: req.body.nome,
        preco: req.body.preco
    });
    res.send("Produto cadastrado com sucesso!");
});

app.post("/realizarCompra", async(req, res) => {
    const produtoIds = Array.isArray(req.body.produtoId)
        ? req.body.produtoId
        : [req.body.produtoId];
    const quantidades = Array.isArray(req.body.quantidade)
        ? req.body.quantidade
        : [req.body.quantidade];
    const pessoa = await db.Pessoa.findByPk(req.body.pessoaId);

    if (!pessoa) {
        return res.status(404).send("Pessoa nao encontrada.");
    }

    let valorTotalCompra = 0;
    const itensDaCompra = [];

    for (let i = 0; i < produtoIds.length; i += 1) {
        const produtoId = Number(produtoIds[i]);
        const quantidade = Number(quantidades[i]);

        if (!produtoId || !quantidade || quantidade <= 0) {
            continue;
        }

        const produto = await db.Produto.findByPk(produtoId);

        if (!produto) {
            continue;
        }

        const valorUnitario = Number(produto.preco);
        const valorTotalItem = valorUnitario * quantidade;

        valorTotalCompra += valorTotalItem;
        itensDaCompra.push({
            produto,
            quantidade,
            valorUnitario,
            valorTotalItem
        });
    }

    if (itensDaCompra.length === 0) {
        return res.status(400).send("Informe pelo menos um produto valido para a compra.");
    }

    const compra = await db.Compra.create({
        pessoaId: pessoa.id,
        valor_total: valorTotalCompra
    });

    for (const item of itensDaCompra) {
        await compra.addProduto(item.produto, {
            through: {
                quantidade: item.quantidade,
                valor_unitario: item.valorUnitario.toFixed(2),
                valor_total: item.valorTotalItem.toFixed(2)
            }
        });
    }

    res.send(`Compra realizada com sucesso! Valor total: R$ ${valorTotalCompra.toFixed(2)}`);
});

app.get("/compras", async(req, res) => {
    const compras = await db.Compra.findAll({
        include: [
            { model: db.Pessoa },
            {
                model: db.Produto,
                through: {
                    attributes: ["quantidade", "valor_unitario", "valor_total"]
                }
            }
        ]
    });
    res.json(compras);
});

app.get("/listarCompras", async(req, res) => {
    const compras = await db.Compra.findAll({
        include: [
            { model: db.Pessoa },
            {
                model: db.Produto,
                through: {
                    attributes: ["quantidade", "valor_unitario", "valor_total"]
                }
            }
        ]
    });
    res.json(compras);
});



app.listen(8081, () => {
    console.log("Servidor rodando na porta em http://localhost:8081");
});
