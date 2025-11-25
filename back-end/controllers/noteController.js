import noteModel from "../models/note.js";

export const createNote = async (req, res) => {
  try {

    const body = req.body;
    console.log("body", body);

   if (!req.body.title || !req.body.note) {
  return res.status(400).json({
    message: "Required fields are missing",
    status: false,
  });
}


 const saveObj = {
  ...body,
   createdBy: req.user._id,
    };

    await noteModel.create(saveObj);

    res.status(201).json({
      message: "Created!",
    });
  } catch (error) {
    res.status(500).json({
      message: "error!",
    });
  }
};

export const singleNote = async (req, res) => {
  const params = req.params.id;


  const findNotes = await noteModel.findById(req.body)

  res.json({
    message : "notes found"
  })
  


  
};

