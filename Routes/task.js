const express = require('express');

const Router = express.Router()


Router.get('/new', (req, res) => {
  res.send('User New Form')
})

let tasks = [
  {
    "id": 1,
    "title": "Learning Express",
    "description": "Finishing CRUD tutorials",
    "status": "pending"
  }
];
// Creating an Id Counter
let nextId = 2;

// GET /api/tasks -read all tasks
Router.get('/', (req, res) => {

  res.json({ success: true, data: tasks });
  console.log('done with 1')
});
//GET /api/tasks/:id - read one task
Router.get('/:id', (req, res) => {
  //create task as a constant using t as a variable name to request parameters of id
  const task = tasks.find(t => t.id === parseInt(req.params.id))
  // control statement , if no task, return 404
  if (!task) return res.status(404).json({ success: false, message: 'task not Found' });
    res.json({ success: true, data: task });

 console.log('done with 2')
});

//POST api/tasks -Create task
Router.post('/', (req, res) => {
  console.log("fuck")
  const { title, description, status } = req.body;


  //Basic Validation
  if (!title) return res.status(400).json({ success: false, message: "Title is required" });
  if (status && !["pending", "completed"].includes(status)) {
    return res.status(400).json({ success: false, message: "Status must be pending or completed" })
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    status: status || 'pending'
  };

  tasks.push(newTask);
  res.status(201).json({ success: true, data: newTask });
 console.log('done with 3')
});

// PUT /api/tasks/:id Update task by id
Router.put('/:id',(req,res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task)  return  res.status(404).json({success:false, message:"Task not Found"});

  const {title, description, status} = req.body;
  if(status && !["pending", "completed"].includes(status)) {
    return res.status(400).json({success: false, message:"Status must be pending or completed"});
  }
task.title =title?? task.title;
task.description = description?? task.description;
task.status = status?? task.status;

res.json({success:true , data: task});
 console.log('done with 4')
});

//DELETE /api/tasks/:id - Delete task
Router.delete('/:id',(req,res) => {
  const index  = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if(index === -1) 
    return res.status(404).json({success:false,message:"Task Not Found"});

  const deleted = tasks.splice(index,1);
  res.json({success: true,  data: deleted[0]})
   console.log('done with 5')
})


module.exports = Router