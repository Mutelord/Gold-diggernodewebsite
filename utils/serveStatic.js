import path from "node:path"
import fs from "node:fs/promises"
import {sendResponse} from "./sendResponse.js"
import {getContentType} from "./getContentType.js"

export async function serveStatic (baseDir, req, res) {
    const publicDir = path.join(baseDir, "public")
    const filePath = path.join(publicDir, 
        req.url === "/" ? "index.html" : req.url
    )
    const contentType = getContentType(path.extname(filePath))
    try {
        const content = await fs.readFile(filePath)
        sendResponse(res, 200, contentType, content)
    } catch (err) {
        if(err.code === "ENOENT") {
            const content = await fs.readFile(path.join(publicDir, "404.html"))
            sendResponse(res, 404, "text/html", content )
        } else {
            sendResponse(res, 500, "text/html", `<h1>Something went wrong. error: ${err} </h1>`)
            throw new Error("Something went wrong internally, location: serveStatic.js")
            

        }
        console.error(err)
    }
}