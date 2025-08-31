import dotenv from 'dotenv'
dotenv.config()

console.log('Valor da DATABASE_URL:', process.env.DATABASE_URL);

import express from 'express'
import prismaPkg from '@prisma/client'
const { PrismaClient } = prismaPkg

const prisma = new PrismaClient()
const app = express()
app.use(express.json()) //le json
const port = 4000


app.get('/cadastro', async (req, res) => {
    res.send('funcionando')
    res.status(200)
})

app.post('/cadastro', async (req, res) => {
    try {
        const novoUsuario = await prisma.user.create({
            data: {
                nome:      req.body.nome,
                email:     req.body.email,
                password:  req.body.password,
                birthdate: req.body.birthdate,
                posicao:   req.body.posicao,
                time:      req.body.time,
                whatsapp:  req.body.whatsapp,
            }
        });

        // Envia uma resposta de sucesso para o cliente
        res.status(201).json({ message: "Usuário criado com sucesso!", user: novoUsuario });

    } catch (error) {
        // Envia uma resposta de erro caso algo dê errado
        console.error("Erro ao criar usuário:", error);
        res.status(500).json({ message: "Ocorreu um erro no servidor." });
    }
});

app.listen(port)

