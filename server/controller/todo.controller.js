
const { v4 } = require("uuid");
const { read_file, write_file } = require("../manager/manager");

const addtodolist = async (req, res) => {
  try {
    const { todo, time, duration_of_work } = req.body;
    const filedata = read_file("todolist.json");

    filedata.push({
      id: v4(),
      todo,
      time,
      duration_of_work,
    });

    write_file("todolist.json", filedata);
    res.status(201).json({
      message: "Succesful added!",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const alltodolist = async (req, res) => {
  try {
    const filedata = read_file("todolist.json");
    res.status(200).json(filedata);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const onetodolist = async (req, res) => {
  try {
    const { id } = req.params;

    const filedata = read_file("todolist.json");

    const foundeddata = filedata.find((item) => item.id === id);

    if (!foundeddata) {
      return res.status(404).json({
        message: "todo not found!",
      });
    }

    res.status(200).json(foundeddata);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updatetodolist = async (req, res) => {
  try {
    const { todo, time, duration_of_work } = req.body;
    const { id } = req.params;

    const filedata = read_file("todolist.json");
    const foundeddata = filedata.find((item) => item.id === id);

    if (!foundeddata) {
      return res.status(404).json({
        message: "todo not found!",
      });
    }

    filedata.forEach((item) => {
      if (item.id === id) {
        item.todo = todo ? todo : item.todo;
        item.time = time ? time : item.time;
        item.duration_of_work = duration_of_work ? duration_of_work : item.duration_of_work;
      }
    });

    write_file("todolist.json", filedata);
    res.status(200).json({
      message: "Succesful update",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deletetodolist = async (req, res) => {
  try {
    const { id } = req.params;

    const filedata = read_file("todolist.json");
    const foundeddata = filedata.find((item) => item.id === id);

    if (!foundeddata) {
      return res.status(404).json({
        message: "todo not found!",
      });
    }

    filedata.forEach((item, index) => {
        if(item.id === id){
            filedata.splice(index, 1)
        }
    })

    write_file("todolist.json", filedata)
    res.status(200).json({
        message: "Succesful deleted!"
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addtodolist,
   alltodolist,
  onetodolist,
  updatetodolist,
  deletetodolist
};
