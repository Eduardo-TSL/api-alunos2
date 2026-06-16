const express = require('express')
const swaggerUi = require('swagger-ui-express')
const swaggerJsdoc = require('swagger-jsdoc')

const app = express()
const porta = 3000

app.use(express.json())

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Alunos',
      version: '1.0.0',
      description: 'API para gerenciar alunos'
    },
    servers: [{ url: 'http://localhost:3000' }]
  },
  apis: ['./index.js']
}

const swaggerDocs = swaggerJsdoc(swaggerOptions)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs))

let alunos = [
  { id: 1, nome: 'Ana Silva', curso: 'Engenharia' },
  { id: 2, nome: 'Bruno Costa', curso: 'Direito' }
]

/**
 * @swagger
 * /alunos:
 *   get:
 *     summary: Lista todos os alunos
 *     responses:
 *       200:
 *         description: Lista de alunos retornada com sucesso
 */
app.get('/alunos', (req, res) => {
  res.json(alunos)
})

/**
 * @swagger
 * /alunos/{id}:
 *   get:
 *     summary: Busca um aluno pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Aluno encontrado
 *       404:
 *         description: Aluno não encontrado
 */
app.get('/alunos/:id', (req, res) => {
  const aluno = alunos.find(a => a.id === Number(req.params.id))
  if (!aluno) {
    return res.status(404).json({ mensagem: 'Aluno não encontrado' })
  }
  res.json(aluno)
})

/**
 * @swagger
 * /alunos:
 *   post:
 *     summary: Cadastra um novo aluno
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               curso:
 *                 type: string
 *     responses:
 *       201:
 *         description: Aluno criado com sucesso
 */
app.post('/alunos', (req, res) => {
  const { nome, curso } = req.body
  const novoAluno = {
    id: alunos.length > 0 ? alunos[alunos.length - 1].id + 1 : 1,
    nome,
    curso
  }
  alunos.push(novoAluno)
  res.status(201).json(novoAluno)
})

/**
 * @swagger
 * /alunos/{id}:
 *   put:
 *     summary: Atualiza um aluno existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               curso:
 *                 type: string
 *     responses:
 *       200:
 *         description: Aluno atualizado com sucesso
 *       404:
 *         description: Aluno não encontrado
 */
app.put('/alunos/:id', (req, res) => {
  const aluno = alunos.find(a => a.id === Number(req.params.id))
  if (!aluno) {
    return res.status(404).json({ mensagem: 'Aluno não encontrado' })
  }
  const { nome, curso } = req.body
  if (nome) aluno.nome = nome
  if (curso) aluno.curso = curso
  res.json(aluno)
})

/**
 * @swagger
 * /alunos/{id}:
 *   delete:
 *     summary: Remove um aluno
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Aluno removido com sucesso
 *       404:
 *         description: Aluno não encontrado
 */
app.delete('/alunos/:id', (req, res) => {
  const index = alunos.findIndex(a => a.id === Number(req.params.id))
  if (index === -1) {
    return res.status(404).json({ mensagem: 'Aluno não encontrado' })
  }
  alunos.splice(index, 1)
  res.status(204).send()
})

app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`)
  console.log(`Documentação em http://localhost:${porta}/api-docs`)
})