// const express= require ("express") //antigo common Js
import express from "express" //atual ESG
const app = express()

app.use(express.json())
let proximoId = 2

let LISTARALUNOS = [{
    id: 1, nome: "Vitor"
},
{
    id: 2, nome: "Julia"
},
{
    id: 3, nome: "Jansen"
}]

app.get("/", (req, res) => {
    res.status(200).json({
        msg: "Bom dia"
    })
})

app.get("/alunos", (req, res) => {
    res.status(200).json(LISTARALUNOS)
})

app.get("/alunos/:valor", (req, res) => {
    const idParametro = Number(req.params.valor)
    const aluno = LISTARALUNOS.find(a => a.id === idParametro)

    if (!aluno) {
        return res.status(404).json({
            msg: "Aluno não encontrado"
        })
    }

    res.status(200).json(aluno)
})

app.post("/alunos", (req, res) => {
    console.log(req.body)
    const { nome } = req.body
    if (!nome) {
        res.status(400).json({
            msg: "Gentileza, preencher o nome!"
        })
    }
    const id = LISTARALUNOS.length > 0 ? LISTARALUNOS[LISTARALUNOS.length - 1].id + 1 : 1
    const aluno = { id, nome }
    LISTARALUNOS.push(aluno)
    res.status(201).json({ msg: "Aluno cadastrado" })
})

app.post("/alunos/:id", (req, res) => {
    console.log("Parâmetro recebido:", req.params)
    const idParametro = Number(req.params.id)
    console.log("idParametro:", idParametro)
    if (idParametro) {
        return res.status(400).json({
            msg: "Não informe o ID na URL para cadastro!"
        })
    }
})


// Alterar aluno
app.put("/alunos/:codigo", (req, res) => {
    const idParametro = Number(req.params.codigo)
    const indiceAluno = LISTARALUNOS.findIndex(a => a.id === idParametro)
    const { nome } = req.body

    if (indiceAluno === -1) {
        return res.status(404).json({ msg: "Aluno não encontrado" })
    }
    if (!nome) {
        return res.status(400).json({ msg: "Preencher com o nome" })
    }

    LISTARALUNOS[indiceAluno] = {
        id: idParametro, nome
    }
    res.status(200).json({ msg: "Aluno alterado com sucesso" })
})

// Solução do put (erro 404)
app.put("/alunos/", (req, res) => {
    console.log("Parâmetro do Put: ", req.params)
    const idParametro = req.params.codigo ? Number(req.res.codigo) : 0
    // Condição ? Valor_verdadeiro : valor_falso
    console.log("idParametro:", idParametro)
    if (idParametro === 0) {
        return res.status(400).json({ msg: "Id é obrigatório" })
    }
})


app.delete("/alunos/:codigo", (req, res) => {
    const idParametro = Number(req.params.codigo) //String number, boolean
    const aluno = LISTARALUNOS.findIndex(a => a.id === idParametro)

    if (aluno == -1) {
        return res.status(404).json({ msg: "Aluno não encontrado" })
    }

    LISTARALUNOS.splice(aluno, 1)
    res.status(200).json({ msg: "Aluno excluido com sucesso!" })
})

app.delete("/alunos/", (req, res) => {
    console.log("Parâmetro do Put: ", req.params)
    const idParametro = req.params.codigo ? Number(req.res.codigo) : 0
    // Condição ? Valor_verdadeiro : valor_falso
    console.log("idParametro:", idParametro)
    if (idParametro === 0) {
        return res.status(400).json({ msg: "Id é obrigatório" })
    }
})


app.listen(5000, () => {
    console.log("Server is ON")
})