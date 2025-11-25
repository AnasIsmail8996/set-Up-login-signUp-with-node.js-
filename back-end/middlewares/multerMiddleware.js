import multer from "multer"
import fs, { existsSync } from "fs"



const storage= multer.diskStorage({
    destination : (req, file, cb)=>{
  if(!existsSync("./uploads/")){
    fs.mkdir("./uploads/" , (err , res)=>{
       cb(null , "./uploads/")
    })
  }else{
    cb(false , "./uploads/")
  }
    },

    filename : (req , file, cb)=>{
          const fileName= `${new Date().getTime()} - ${file.originalname}`
          cb(null, fileName)
    }
})



export const upload= multer({
    storage : storage
})