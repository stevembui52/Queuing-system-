import fs from "node:fs/promises"
import path from "node:path"

export async function readQue() {
    const quePath = path.join("data", "queue.json")

    const readData = await fs.readFile(quePath, "utf8")
    const ticket = JSON.parse(readData)
    return ticket 
    
}
export async function saveQue(data){
    try {
        const quePath = path.join("data", "queue.json")
        await fs.writeFile(quePath, JSON.stringify(data, null, 2))
    } catch (error) {
        console.error(error)
    }
}