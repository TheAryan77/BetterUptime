import express from 'express'
import {client} from "../../packages/store/index"
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API is running");
})

app.post("/website", async (req, res) => {
    try {
        const {url} = req.body;
        const website = await client.website.create({
            data: {
                url,
                timeAdded: new Date()
            }
        });
        return res.json({
            id:website.id,
            website,
            message: "Website created successfully"
        });
    } catch (error) {
        return res.status(500).json({ error: "Failed to create website" });
    }
})

app.get("/status/:websiteId",async (req,res)=>{
    const {websiteId} = req.params;
    const website = await client.website.findUnique({
        where: {
            id: websiteId
        }
    })
    if(!website){
        return res.json
    }
    return res.json(website)
})

app.listen(3001, async () => {
    try {
        await client.$connect();
        console.log("API running on port 3001");
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Failed to connect to database:", error);
        process.exit(1);
    }
});