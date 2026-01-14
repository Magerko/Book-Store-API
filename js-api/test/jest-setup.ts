import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({
    path: path.resolve(process.cwd(), '.env.test')
});

console.log('Jest Setup: DATABASE_URL is', process.env.DATABASE_URL);