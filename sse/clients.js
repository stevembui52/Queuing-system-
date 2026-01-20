const clients = []

export function addClient(res){    
    clients.push(res)
    console.log(clients, res);
}

export function removeClient(res){
    const index = clients.indexOf(res)
    if (index !== -1){
        clients.splice(index, 1)
    }
}

export function broadcast(data){
    clients.forEach(client =>{
        client.write(`data:${JSON.stringify(data)}\n\n`)
    })
}