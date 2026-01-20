import { addClient, removeClient } from "../sse/clients.js"
import { readQue } from "./handleFiles.js"

export async function stream(req, res){
    console.log("SSE stream requested");
    res.statusCode = 200

    res.setHeader("Content-Type", "text/event-stream")
    res.setHeader("Cache-Control", "no-cache")
    res.setHeader("Connection", "keep-alive")

    const ticket = await readQue()
    res.write(`data:${JSON.stringify({current:ticket.current})}\n\n`)
    addClient(res)

    req.on('close', ()=>{
        removeClient(res)
    })
}