import express from 'express'
import connectDB from './DB/connection.db.js'
import userController from './modules/user/user.controller.js'
import bookController from './modules/book/book.controller.js'
const bootstrap = async() => {
    const app = express()
    const port = 3000 

    app.use(express.json());




    await connectDB()
    app.use('/auth', userController)
     app.use('/books',bookController)

        app.get('/', (req, res, next) => {
            res.json({message:'welcome to books review app 📖🌸 '})
})
        app.get('{/*dummy}', (req, res, next) => {
            res.json({message:'invalid routing '})
     })
     app.listen(port, () => {
        console.log(`server is running on port :::${port} 🚀`);
         
     })
    
}
export default bootstrap