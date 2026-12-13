// npm install express, npm install cors - usado

const dados = require('./usuarios.json');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors())
app.use(express.json());

app.listen(3000, () => {
    console.log("Servidor iniciado!");
});

app.post('/cadastro', (req, res) => {

    console.log("os dados foram recebidos: ", req.body)

    const senha = req.body.senha;
    const email = req.body.email;

    console.log(senha);
    console.log(email);

    res.send("Dados recebidos!");

});

app.get('/login', (req, res) => {

    const email = req.query.email;
    const senha = req.query.senha;

    if(dados.usuarios.some(usuario => usuario.email === email)){
        const indice = dados.usuarios.findIndex(usuario => usuario.email === email);

        if(dados.usuarios[indice].senha == senha){
            res.send(`consulta realizada! seu id é ${dados.usuarios[indice].id}`);

        } else{
            res.send("Email ou senha incorretos");
        }
        
    } else{
        res.send("Email ou senha incorretos");
    }

});