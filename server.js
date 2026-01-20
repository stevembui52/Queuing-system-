import http from 'node:http'
import { servestatic } from './utils/serveStatic.js'
import {handleTicket, serveNext} from './utils/handleTicket.js'
import { stream } from './utils/stream.js'

const port =3000

const __dirname = import.meta.dirname

const server =  http.createServer(async (req, res)=>{
    if (req.url === '/api/stream'){
        if (req.method === 'GET'){
            stream(req, res)
            return
        }
    }

    if (req.url === '/api/ticket'){
        if (req.method === 'POST'){
            await handleTicket(req, res)
            console.log("Ticket generated successfully");
            return
        }
    }
    if(req.url === '/api/next'){
        if (req.method === 'POST'){
            await serveNext(req, res)
            console.log('next ticket on line');
            return
        }
    }
    
    await servestatic(__dirname, req, res) 
})


server.listen(port, ()=>console.log(`server is listening on port ${port}`))