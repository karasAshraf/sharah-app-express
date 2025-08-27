
import * as dotenv from "dotenv";
import path from "node:path";

dotenv.config({ path: path.resolve("./src/config/.env") });


import bootstrap from "./app.controller.js";



bootstrap();
