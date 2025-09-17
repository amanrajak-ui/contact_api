import express from 'express';
import mongoose from 'mongoose';
import userRouter from './Routes/user.js'
import contactRouter from './Routes/contact.js'
import { config } from 'dotenv';



const app = express();

// express built-in body parser
app.use(express.json());

//user route
app.use('/api/user',userRouter);


//.env setup
config({path:'.env'})



//home route
app.get("/", (req, res) => {
  res.json({ message: "This is home route working testing in thunder " });
});


// contact router
app.use('/api/contact',contactRouter)





mongoose.connect(process.env.MONGO_URI,
  { dbName:"Nodejs_Express_Course" }                       //YAHA CHANGES
).then(() => console.log("mongodb connected"))
 .catch((error) => console.log("error", error));



const port = process.env.PORT;
app.listen(port, () => console.log(`server is running at port ${port}`));
