import express from "express";
import cors from 'cors'
import service from "./src/services/service.js";

const app = express();
app.use(express.json());
app.use(cors())

app.get("/clientes", async (req, res) => {
    try{
        const reparaciones = await service.getAll();
        res.json(reparaciones);
    }catch(e){
        console.log(e)
        res.status(500).send({mensaje: 'Ha ocurrido un error interno.'})
    }
   
})

app.post('/clientes', async (req, res) => {
    try{
       const nuevo =  await service.create(req.body)
    return res.json(nuevo);
    }catch(e){
        console.log(e)
        res.status(500).send({mensaje: 'Ha ocurrido un error interno.'})
    }
});

app.listen(3001, () => {
    console.log("Servidor iniciado en el puerto 3001");
});
