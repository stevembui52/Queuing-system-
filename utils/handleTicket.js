import { readQue, saveQue} from "./handleFiles.js"
import { broadcast } from "../sse/clients.js"
import { sendResponse } from "./sendResponse.js"

export async function handleTicket(req, res){
    // read the queue 
    const ticket = await readQue()
    // increment lasticket
    ticket.lastTicket+=1
    // push the ticketto the queue array
    ticket.queue.push(ticket.lastTicket)
    // Write to file
    await saveQue(ticket)
    sendResponse(res, 200, 'application/json', JSON.stringify({ ticket: ticket.lastTicket }))

}

export async function serveNext(req, res){
    // read the file
    const ticket = await readQue()
    // check if the queue array has ticket 
    if(ticket.queue.length > 0){
        // if length is > 0 remove first element 
        ticket.current = ticket.queue.shift()
        // write to file
        await saveQue(ticket)
        
        broadcast({current:ticket.current})
    }
    sendResponse(res, 200, 'application/json', JSON.stringify({ ticket: ticket.lastTicket }))
}
