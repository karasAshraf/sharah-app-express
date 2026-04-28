// import path from "node:path";
// import * as dotenv from "dotenv";
//  dotenv.config({ path: path.resolve("./src/config/.env") });
import path from "node:path";
import express    from'express'
import authcontroller from "./muduls/auth/auth.controller.js"
import usersController from "./muduls/users/user.controller.js"
import messageController from "./muduls/message/message.controller.js"
import connectDB from './DB/conection.DB.js'
import {globalErrorHandling} from './utils/reponse.js';
import morgan from "morgan";
import { rateLimit } from 'express-rate-limit'
import helmet from "helmet";
import cors from "cors"
const limiter =rateLimit({
  windowMs:15*60*1000,
  limit:100,
legacyHeaders:false
})
const bootstrap = async()=>{


const app = express()



const port = process.env.PORT

// var whitelist = process.env.ORIGINS.split(",") ||[]
// var corsOptions = {
//   origin: function (origin, callback) {
//     if (whitelist.indexOf(origin) !== -1) {
//       callback(null, true)
//     } else {
//       callback(new Error('Not allowed by CORS'))
//     }
//   }
// }
// //deplement frontend with Backend
// app.use(cors(corsOptions))
app.use(cors())
app.use(helmet())
app.use(limiter) //the all lavele application
app.use(morgan("common"))


//DB
await connectDB()
//multer 
app.use('/uploads',express.static(path.resolve("./src/uploads")))

// app.use("/auth",limiter)

// const Ulimiter =rateLimit({
//   windowMs:15*60*1000,
//   limit:2,
// legacyHeaders:false
// })
// app.use("/user",Ulimiter)



//psrss date 
app.use(express.json())

app.use("/message",messageController)
app.use("/users",usersController)
app.use("/auth",authcontroller)
app.get('/', (req, res) => res.send('wolcame the app '))
    app.all("{/*dummy}", (req, res) => res.status(404).json({ message: "in_vaild routing" }))

app.use(globalErrorHandling)

app.listen(port, () => console.log(`Example app listening on port ${port}!`))


}
export default bootstrap
