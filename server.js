const express = require ('express')
const sequelize = require('./database/database')
const PORT = 420
const app = express()
const router = require('./routes/route')

// to create a migration and or model  npx sequelize-cli model:generate --name Artiste --attributes name:string,genre:string,record_label:string,country:string,is_Married:boolean
app.use(express.json());

app.use(router);

const database = async ()=>{
    try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    } catch (error) {
    console.error('Unable to connect to the database:', error); 
    }
}

database()


app.listen(PORT,()=>{
    console.log(`Server is listening to PORT: ${PORT} yeahhh boiiii`);
})