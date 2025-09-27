import express from 'express'
import { mutate, throne } from './empress.js'
import dotenv from 'dotenv'
dotenv.config()
const app = express()
app.use(express.json())
app.post('/mutate', async (req, res) => res.json({ status: 'finished', result: await mutate(req.body) }))
app.get('/throne', async (req, res) => res.json({ throne: await throne() }))
app.listen(process.env.PORT || 7272, () => console.log('[EMPRESS] Cloud limb live. Sovereign.'))
