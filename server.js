const express = require('express');
const mysql = require('mysql2');

const app = express();

// para pegar dados do formulário
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use(express.json());

// conexão com MySQL (XAMPP)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // padrão do XAMPP
    database: 'meubanco'
});

// conectar
db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar:', err);
    } else {
        console.log('Conectado ao banco!');
    }
});

// rota do formulário
app.post('/cadastrar', (req, res) => {
    const { nome, email, comentarios } = req.body;

    const sql = 'INSERT INTO usuarios (nome, email,comentarios) VALUES (?, ?, ?)';

    db.query(sql, [nome, email, comentarios], (err) => {
        if (err) {
            console.error(err);
            res.send('Erro ao salvar');
        } else {
            res.send('Salvo com sucesso!');
        }
    });
});

app.get('/cadastrar', (req, res) => {

    const sql = 'select * from usuarios';

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: "Erro ao buscar usuários" });
        }

        res.json(results)

    });
});


app.put('/cadastrar/:id', (req, res) => {
    const { id } = req.params;
    const { nome, email, comentarios } = req.body;

    const sql = 'UPDATE usuarios SET nome = ?, email = ?, comentarios = ? WHERE id = ?';

    db.query(sql, [nome, email, comentarios, id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: "Erro ao atualizar o usuário" });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ mensagem: "Usuário não localizado" });
        }

        res.json({ mensagem: 'Usuário atualizado com sucesso!' });
    });
});

app.delete('/cadastrar/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM usuarios WHERE id = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ erro: "Erro ao excluir o usuário" });
        }

        res.json({ mensagem: 'Usuário excluído com sucesso!' });

    });
});

app.listen(3000, () => {
    console.log('Rodando em http://localhost:3000');
});