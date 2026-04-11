import dotenv from 'dotenv/lib/main.js';
import connectDB from './config/database.js';
import app from './app.js';


dotenv.config({

    path:'./.env'
});

const startServer = async () => {
    try{
        await connectDB();

        app.on ('error', (error) => {
            console.log("error", error);
            throw error;
        });

        app.listen(process.env.PORT || 8000,() => {
            console.log (`server is run on port :
                $ {process.env.PORT}`);

        })
    }catch (error) {
        console.log("mongoDB connection failed!!", error);
        
    } 
}

startServer();

