const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/studentsDB1')
  .then(() => console.log("Connected"))
  .catch(err => console.log(err));
mongoose.connection.once("open",() => console.log("we r connected")).on("error",(error)=>{
console.warn("An error occured",error)
}
)

