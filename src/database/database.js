import { connection } from "next/server"
import {Pool} from "pg"

const url = "postgresql://neondb_owner:npg_kuPx4HdJ2yXf@ep-aged-moon-acwrdzhm-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";

const database = new Pool({
    connectionString: url,
});

export default database;