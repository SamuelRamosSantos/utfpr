const Pessoa = require('./pessoa');

(async () => {
  // 1. Primeiro cria a tabela
  await Pessoa.sync({ force: true });

  // 2. Depois insere
  await Pessoa.create({ nome: "Andre", descricao: "professor" });

  // 3. Busca por ID
  const pessoa = await Pessoa.findByPk(1);
  console.log(pessoa.dataValues.nome);

  // 4. Busca todos
  const pessoas = await Pessoa.findAll();
  console.log(JSON.stringify(pessoas[0].dataValues.descricao));
  console.log(JSON.stringify(pessoas[1]?.dataValues.nome));

  // 5. Atualiza
  let p = await Pessoa.findByPk(1);
  p.nome = "Teodoro";
  const resultadoSave = await p.save();
  console.log(resultadoSave);
})();