

export function sendResponse(res, statusCode, type, data){
    res.statusCode = statusCode
    res.setHeader('Content-Type', type)
 
    res.end(data)
}