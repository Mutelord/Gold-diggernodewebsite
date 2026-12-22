import http from "node:http"
import fs from "node:fs/promises"
import path from "node:path"
import {sendResponse} from "./utils/sendResponse.js"
import { serveStatic } from "./utils/serveStatic.js"
import {handlePost, handleUpdates} from "./handler/routeHandlers.js"
const __dirname = import.meta.dirname
const PORT = 8000
const server = http.createServer(async (req, res) => {

    try {
        if (req.url === "/update") {
        console.log("reached/update")
        return await handleUpdates(req, res)
    }
        else if(!req.url.startsWith("/api")) {
        serveStatic(__dirname, req, res )
    } else if (req.url.startsWith("/api")) {
        sendResponse(res, 404, "application/json", JSON.stringify({error: "This website has no API's open to the public"})  )
    } else if(req.url.startsWith("/purchase/gold")) {
        if (req.method === "POST") {
            handlePost(req, res)
        } else {
            sendResponse(res, 400, "application/json", JSON.stringify({error: "The given path only takes 'POST' as a method."}))
        }
    }
    } catch (err) {
        console.error(err)

    }
    
})

server.listen(PORT, () => {console.log(`Twat you on dat ${PORT} server`)})