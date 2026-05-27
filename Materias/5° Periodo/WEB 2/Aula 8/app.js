const db_mongoose = require('./config/db_mongoose');
const mongoose = require('mongoose');
const Campus = require('./models/campus');
const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

mongoose.connect(db_mongoose.connection)
.then(()=>{
    console.log('Conectado');

    app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
    });

})
.catch((err)=>{
    console.log('Erro ao conectar:', err);
});

app.get('/', (req, res) => {
    res.redirect('/inicio');
});

app.get('/inicio', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/cadastrarCampus', async (req, res) => {
    try {
        await Campus.create({
            nome: req.body.nome,
            universidade: req.body.universidade,
            endereco: req.body.endereco,
            qtdAlunos: req.body.qtdAlunos
        });
        res.send('Campus cadastrado com sucesso!');
    } catch (err) {
        res.status(500).send('Erro ao cadastrar: ' + err);
    }
});

app.get('/listarCampi', async (req, res) => {
    try {
        await Campus.find().then((campi) => {
            res.json(campi);
        });
    }
    catch (err) {
        res.status(500).send('Erro ao listar: ' + err);
    }
});

app.post('/atualizarCampus', async (req, res) => {
    try {
        const campi = await Campus.findOneAndUpdate(
            {universidade: req.body.universidade},
            {universidade: req.body.novaUniversidade},
            {qtdAlunos: req.body.qtdAlunos},
            {qtdAlunos: req.body.novaQtdAlunos},
            {nome: req.body.nome},
            {nome: req.body.novoNome},
            {new: true}
        );
        res.send ('Campus atualizado com sucesso!');
        
    }
    catch (err) {
        res.status(500).send('Erro ao atualizar: ' + err);
    }
});

app.post('/deletarCampus', async (req, res) => {
    try {
        const campi = await Campus.findOneAndDelete(
            {universidade: req.body.universidade});
        res.send('Campus deletado com sucesso!');
        
    }
    catch (err) {
        res.status(500).send('Erro ao deletar: ' + err);
    }
});

/*
function insereCampus(){
    new Campus({
        nome: 'Dois Vizinhos',
        universidade: 'UTFPR',
        endereco: 'Estrada para...',
        qtdAlunos: 1500
    })
    .save()
    .then(()=>{
        console.log('Campus cadastrado');
    })
    .catch((err)=>{
        console.log('Erro ao cadastrar campus: ' + err);
    });
}

async function consultaCampus(){
    const campi = await Campus.find({universidade: 'UTFPR'});
    console.log(campi);
}

async function atualizaCampus(){
    const campi = await Campus.findOneAndUpdate(
        {universidade: 'UTFPR'},
        {universidade: 'UTFPR-DV'},
        {new: true}
    );
    console.log(campi);
}

async function deletaCampus(){
    const campi = await Campus.findOneAndDelete(
        {universidade: 'UTFPR'});
    console.log(campi);
}
*/
