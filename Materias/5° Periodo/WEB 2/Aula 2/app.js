const express = require ('express');
const app = express();
const path = require ('path');
const url = require ('url');

app.use(
    express.urlencoded({
        extended: true
    })
)

app.use(express.json());

app.listen(8081, function(){
    console.log("Servidor no http://localhost:8081")
});

app.get("/cadastro/",function(req, res){
    res.sendFile (path.join(__dirname + '/cadastro.html'));
});

app.post("/confirma/", function(req,res){
    q = url.parse(req.url, true);
    res.send('Cadastro Concluido: '+ req.body.nome + " " + req.body.sobrenome);
});




