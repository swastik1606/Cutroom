import express from "express"
import { createClient, editClient, deleteClient, getClients } from "../controllers/clientsController.js"

export const apiRouter = express.Router()

//clients

apiRouter.get('/clients', getClients)
apiRouter.post('/clients/add', createClient)
apiRouter.put('/clients/edit/:id', editClient)
apiRouter.delete('/clients/delete/:id', deleteClient)