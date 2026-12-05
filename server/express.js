import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import registrationRoutes from './routes/registration.routes.js'
import userRoutes from './routes/user.routes.js'
import authRoutes from './routes/auth.routes.js'
import jobRoutes from './routes/job.routes.js'
import contactRoutes from './routes/contact.routes.js'
import path from 'path'

const app = express();
const CURRENT_WORKING_DIR = process.cwd()
app.use(express.static(path.join(CURRENT_WORKING_DIR, 'dist/app')))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', registrationRoutes)
app.use('/', userRoutes)
app.use('/', authRoutes)
app.use('/', jobRoutes)
app.use('/', contactRoutes)

// open React pages like /contact directly
app.get(/^\/(?!api|auth).*/, (req, res) => {
    res.sendFile(path.join(CURRENT_WORKING_DIR, 'dist/app/index.html'))
})
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        res.status(401).json({"error" : err.name + ": " + err.message})
    } else if (err) {
        res.status(400).json({"error" : err.name + ": " + err.message})
        console.log(err)
    }
})

export default app;