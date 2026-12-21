
export async function handlePost(req, res) {
    
}
export async function handleUpdates (req, res) {
            res.statusCode = 200
            res.setHeader("Content-Type", "text/event-stream")
            res.setHeader("Cache-Control", "no-cache")
            res.setHeader("Connection", "keep-alive")
            res.setHeader("Access-Control-Allow-Origin", "*")
        setInterval(() => {
                        const content = Math.floor(Math.random()*10500)
            res.write(`data: ${JSON.stringify({goldPrice: content})}\n\n`)
            console.log("HEY I AM GETTING USED")
                }, 3000
        )
            

     
}