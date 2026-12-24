import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import session from 'express-session'
import { RedisStore } from 'connect-redis'
import { createClient } from 'redis'
import { MONGO_USER, MONGO_PASSWORD, MONGO_IP, MONGO_PORT, SESSION_SECRET, REDIS_URL, REDIS_PORT } from './config/config.js'
import userRouter from './routes/userRoutes.js'

const redisClient = createClient({
    socket: { host: REDIS_URL, port: Number(REDIS_PORT) }
})
redisClient.on('error', (err) => console.log('Redis error:', err.message))
redisClient.connect().catch(() => {})

const app = express()
const mongoUrl = `mongodb://${MONGO_USER}:${MONGO_PASSWORD}@${MONGO_IP}:${MONGO_PORT}/?authSource=admin`

const connectWithRetry = () => {
    mongoose.connect(mongoUrl)
        .then(() => console.log("connected"))
        .catch((err) => {
            console.log(err)
            setTimeout(connectWithRetry, 5000)
        })
}

connectWithRetry()
const port = process.env.PORT || 3000

app.use(session({
    store: new RedisStore({ client: redisClient }),
    secret: SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        httpOnly: true,
        maxAge: 30000
    }
}))

app.use(express.json())

app.get("/", (req, res) => {
    res.send("<h2>yeeeeeees Working!</h2>")
})

app.use("/api/v1/users", userRouter)

app.listen(port, () => console.log(`app is listening on port ${port}`))
