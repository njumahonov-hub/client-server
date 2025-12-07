import { ToastContainer, toast } from "react-toastify";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';


function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newDuration, setNewDuration] = useState("");
  const [editid, seteditid] = useState(null);

  const reset = (item) => {
    seteditid(null);
    setNewTodo("");
    setNewTime("");
    setNewDuration("");
  };

  // Fetch all todos
  const getData = () => {
    fetch("http://localhost:4001/alltodolist")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  };

  // Add new todo
  const addtodo = (event) => {
    event.preventDefault();
    if (editid) {
      fetch("http://localhost:4001/updatetodolist/" + editid, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          todo: newTodo,
          time: newTime,
          duration_of_work: newDuration,
        }),
      })
        .then((res) => res.json())
        .then((info) => {
          toast.success(info.message);
          getData();
          reset();
        })
        .catch((error) => console.log(error.message));
    } else {
      fetch("http://localhost:4001/addtodolist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          todo: newTodo,
          time: newTime,
          duration_of_work: newDuration,
        }),
      })
        .then((res) => res.json())
        .then((info) => {
          toast.info(info.message);
          getData();
          reset();
        })
        .catch((error) => console.log(error.message));
    }
  };

  // Delete todo
  const handleDeleteTodo = (id) => {
    fetch(`http://localhost:4001/deletetodolist/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((info) => {
        toast.error(info.message);
        getData();
      })
      .catch((error) => console.log(error.message));
  };

  // update
  const edittodo = (item) => {
    seteditid(item.id);
    setNewTodo(item.todo);
    setNewTime(item.time);
    setNewDuration(item.duration_of_work);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="container mt-4">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <h2>All Todo List</h2>

      {/* Add Todo Form */}

      <form className="mt-5 py-5" onSubmit={addtodo}>
        <input
          type="text"
          placeholder="Todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          className="form-control mb-1"
        />
        <input
          type="text"
          placeholder="Time"
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          className="form-control mb-1"
        />
        <input
          type="text"
          placeholder="Duration"
          value={newDuration}
          onChange={(e) => setNewDuration(e.target.value)}
          className="form-control mb-2"
        />
        <button className="btn btn-primary mb-3" type="submit">
          {editid ? "update" : "add todo"}
        </button>
      </form>

      {/* Todos Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Todo</th>
            <th>Time</th>
            <th>Duration</th>
            <th>Action</th> {/* Action column */}
          </tr>
        </thead>
        <tbody>
          {todos.length > 0 ? (
            todos.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.todo}</td>
                <td>{item.time}</td>
                <td>{item.duration_of_work}</td>
                <td>
                  <button
                    className="btn btn-warning me-2"
                    onClick={() => edittodo(item)}
                  >
                    edit
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => handleDeleteTodo(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <>
              
              <Box sx={{ display: "flex" }}>
                <CircularProgress className="a"/>
              </Box>
              
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TodoList;
