import './loadEnv.js';
import config from './config/config.js'
import app from './server/express.js'
import dns from 'dns';
import mongoose from 'mongoose'

dns.setServers(['8.8.8.8'])

mongoose.connect(config.mongoUri) 
    .then(() => console.log('Connected to the database!'))
    .catch((err) => {
        console.error('Unable to connect to database: ', err.message)
        process.exit(1)
    })

app.get("/", (req, res) => {
    res.json({ message: "Welcome to User application." });
});
app.listen(config.port, (err) => {
    if (err) {
        console.log(err)
    }
    console.info('Server started on port %s.', config.port)
})
