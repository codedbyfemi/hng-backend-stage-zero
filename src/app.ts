import express from 'express'
import axios from 'axios'
import { DateTime } from 'luxon'

const app = express()
app.use(express.json())


app.get("/me", async (req, res, next) => {
    try {
        const catResponse = await axios.get("https://catfact.ninja/fact");

        return res.json({
        status: "success",
        user: {
            email: "oluwafemiolatunji6002@gmail.com",
            name: "Olatunji Oluwafemi Temitope",
            stack: "Node.js/Express (TypeScript)",
        },
        timestamp: DateTime.utc().toISO(),
        fact: catResponse.data.fact
        })
    } catch (err) {
        return res.status(500).json({
        status: "error",
        message: "Unable to fetch cat fact at the moment.",
    });
    }

})


export default app
