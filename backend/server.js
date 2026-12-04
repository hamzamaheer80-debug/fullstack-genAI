require('dotenv').config()
const app = require('./src/app')
const connectToDB = require('./src/config/db')

connectToDB()



const PORT = process.env.PORT || 4010

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})