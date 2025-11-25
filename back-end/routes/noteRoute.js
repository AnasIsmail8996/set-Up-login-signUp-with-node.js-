import express from "express";
import { createNote, singleNote} from "../controllers/noteController.js";
import checkAuth from "../middlewares/authMiddleware.js";

const noteRoute = express.Router();



noteRoute.post("/create-note" ,  checkAuth , createNote )
// noteRoute.get("/all-notes" ,   authMiddleware , getAllNotes )
noteRoute.get("/single-note/:id" ,   checkAuth , singleNote )


export default noteRoute;