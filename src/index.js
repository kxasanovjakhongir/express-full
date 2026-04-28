import express from 'express'
import {config} from 'dotenv'
import { getData, setData } from './helpers/file-data.js'
import {router} from './rout/user.routes.js'
config()
const port = process.env.PORT || 3001
const app=express()

// ----------------------- get -------------------------------

app.use(express.json())
app.use('/users', router)

// ---------------------------- get id-------------------------

app.use('/users:id', router)

// ----------------------------- post ---------------------------

app.use('/users', router)

// ------------------------ put --------------------------------

app.use('/:id', router)

// ------------------------- delete -----------------------------

app.use('/:id', router)

app.listen(port, ()=>{
    console.log(`ishlayatti ${port } da`);
})