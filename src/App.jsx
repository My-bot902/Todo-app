import { useState, useEffect } from 'react'
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Line } from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import './App.css'

function App() {
  const [todo, setTodo] = useState('')
  const [allTodos, setAllTodos] = useState([])
  const [showInput, setShowInput] = useState(false)
  const [deleteId, setDeleteId] = useState(null);
  const [editId, setEditId] = useState(null)


  // 1. Tijori se data nikalne ke liye getItem use karo:
  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(todoString);
      setAllTodos(todos);
    }
  }, []);

  // 2. Tijori mein naya array save karne ke liye parameter (todosToSave) lo:
  const saveToLocalStorage = (todosToSave) => {
    localStorage.setItem("todos", JSON.stringify(todosToSave));
  };


  const handleChange = (e) => {
    setTodo(e.target.value);
  }



  const handleSave = () => {
    if (todo.trim() === "") return; // trim() removes empty spaces. if there are only empty spaces than remove and if after removing there is nothing "" than return and code doesn't move forward after return.

    if (editId) {
      // Update existing todo
      let updatedTodos = allTodos.map((item) => {
        if (item.id === editId) {
          return { ...item, todo: todo };
        }
        return item;
      });
      setAllTodos(updatedTodos);
      setEditId(null); // Edit mode khatam
      saveToLocalStorage(updatedTodos);
    } else {
      // Add brand new todo
      const newTodo = {
        id: uuidv4(),
        todo: todo,
        isCompleted: false
      };
      const newAllTodos = [...allTodos, newTodo];
      setAllTodos(newAllTodos);
      saveToLocalStorage(newAllTodos);

    }

    setTodo('');
  };


  const handleCheckbox = (id) => {
    let newTodos = allTodos.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted }
      }
      return item
    })
    setAllTodos(newTodos)
    saveToLocalStorage(newTodos); 
  }



  const confirmDelete = () => {
    let newTodos = allTodos.filter((item) => {
      return item.id !== deleteId;
    });
    setAllTodos(newTodos);
    setDeleteId(null)
    saveToLocalStorage(newTodos); 
  };

  const handleEdit = (item) => {
    setTodo(item.todo);      // 1. Purana text input box mein daal do
    setShowInput(true);      // 2. Input box khol do (agar band tha)
    setEditId(item.id);      // 3. Yaad rakho ke kis ID wale todo ko edit kar rahe hain
  };









  return (
    <>

      <Navbar />
      <div className="container mx-auto my-10 px-4 flex justify-center">
        {/* Main Card */}
        <div className="card relative w-full max-w-md shadow-xl rounded-xl">

          {/* Card Header */}
          <div className="cardHeader bg-slate-800  text-amber-300 p-4 rounded-t-xl flex items-center justify-between">
            <span className="text-lg cursor-pointer md:hidden">&#9776;</span>
            <h1 className="font-bold text-lg text-center w-full">Manage your Todos</h1>
          </div>

          {/* Card Body */}
          <div className="cardBody bg-white  text-slate-700 p-6 pb-10 rounded-b-xl min-h-[300px]">
            <div className="todos flex flex-col gap-4">


              {allTodos.length === 0 ? (  // Check karo kya array dabbe mein 0 items hain?
                <div>No todos to display</div> // Agar 0 hain, toh yeh text screen par dikhao
              ) : (allTodos.map((item) => {
                return <div key={item.id} className="todo group flex items-center justify-between py-2 border-b border-slate-100">
                  < div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.isCompleted}
                      onChange={() => handleCheckbox(item.id)}
                      className="w-4 h-4 rounded-full accent-amber-500  hover:text-amber-600 cursor-pointer"
                    />
                    <span className={` ${item.isCompleted ? "line-through text-slate-400" : "text-slate-700"} font-medium`}>{item.todo}</span>
                  </div>

                  <div className="buttons flex items-center gap-3 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleEdit(item)} className="text-slate-400 hover:text-green-700">
                      <FaEdit />
                    </button>
                    <button onClick={() => setDeleteId(item.id)} className="text-slate-400 hover:text-red-500">
                      <RiDeleteBin5Line />
                    </button>
                  </div>
                </div>
              }))}
              {/* Single Todo Row */}


            </div>
            {showInput && (
              <div className="flex items-center gap-2 mb-5 pb-4 border-b border-slate-100">
                <input
                  onChange={handleChange}
                  value={todo}
                  type="text"
                  placeholder="Add a todo..."
                  className="w-full px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-amber-400"
                />
                <button
                  className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold text-sm px-4 py-2 rounded-lg cursor-pointer transition-colors"
                  onClick={() => handleSave()}
                >
                  Save
                </button>
              </div>
            )}

          </div>

          {/* Floating Add Button */}
          <button onClick={() => setShowInput(!showInput)} className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-amber-400 hover:bg-amber-500 text-slate-900 font-semibold px-6 py-2.5 rounded-full shadow-md flex items-center gap-2 cursor-pointer">
            <span><FaPlus /></span> New task
          </button>
        </div>
      </div >
      {/* Custom Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full overflow-hidden">
            {/* Modal Header */}
            <div className="bg-slate-800 text-amber-300 px-5 py-3 font-bold text-base">
              Confirm Delete
            </div>

            {/* Modal Body */}
            <div className="p-5 text-slate-700 text-sm">
              Kya aap waqai is task ko delete karna chahte hain?
            </div>

            {/* Modal Buttons */}
            <div className="px-5 py-3 bg-slate-50 flex justify-end gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-1.5 text-sm font-semibold bg-red-500 hover:bg-red-600 text-white rounded-lg cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  )
}

export default App


