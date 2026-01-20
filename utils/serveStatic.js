import path from "node:path";
import fs from 'node:fs/promises'
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./getContentTypes.js";

export async function servestatic(baseDir, req, res){
    const pathToPublic = path.join(baseDir, 'public')
    // default to index.html if root is requsted
    let filePath = path.join(pathToPublic, 
        req.url==='/'? 'index.html':req.url
    )
    // get file extension
    const extname = path.extname(filePath)
    const contentType = getContentType(extname)
    try {
        const content = await fs.readFile(filePath)
        sendResponse(res, 200, contentType, content)
    } catch (error) {
        if (error.code === 'ENOENT'){
            let content = `<h1> 404-file not found</h1>`
            sendResponse(res, 404, 'text/html', content)
        }else{
            sendResponse(res, 500, 'text/html', '<html><h1>Server Error: ${err.code}</h1></html>')
        }
        
    }
    
    


}