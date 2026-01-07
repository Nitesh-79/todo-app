import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    if (saved) return JSON.parse(saved);
    return [];
  })

  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])




  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)

  }

  const handleDelete = (e, id) => {
    const confirmDelete = window.confirm("Do you really want to delete this todo?");

    if (!confirmDelete) {
      return;
    }
    // let index = todos.findIndex(item=>{
    //     return item.id === id;
    //    })
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)


  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")

  }

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)

  }



  return (
    <>
      <Navbar />
      <div className="min-h-[90vh] flex items-start justify-center py-10 px-4 text-gray-800">
        <div className='w-full max-w-2xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50 transition-all'>

          <div className="header mb-8 text-center">
            <h1 className='font-extrabold text-4xl text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 mb-2'>Task Master</h1>
            <p className='text-gray-500 font-medium'>Manage your daily goals efficiently</p>
          </div>

          <div className="addTodo mb-8">
            <h2 className='text-lg font-bold text-gray-700 mb-3 ml-1'>Add New Task</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                onChange={handleChange}
                value={todo}
                placeholder="What needs to be done?"
                className='w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all shadow-sm text-gray-700 placeholder-gray-400'
                type="text"
              />
              <button
                onClick={handleAdd}
                disabled={todo.length < 3}
                className='bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold py-3 px-8 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95 whitespace-nowrap'
              >
                Add
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6 ml-1">
            <label className="relative inline-flex items-center cursor-pointer">
              <input onChange={toggleFinished} type="checkbox" checked={showFinished} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
              <span className="ml-3 text-sm font-medium text-gray-600 select-none">Show Finished Tasks</span>
            </label>
          </div>

          <div className="h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent w-full mb-6"></div>

          <h2 className='text-xl font-bold text-gray-800 mb-4 ml-1'>Your To-Do List</h2>

          <div className="todos space-y-3">
            {todos.length === 0 && <div className='p-8 text-center text-gray-400 bg-gray-50 rounded-xl border-2 border-dashed border-gray-100 flex flex-col items-center justify-center animate-pulse'>
              <span className="text-4xl mb-2">📝</span>
              <span>No tasks yet. Add one above!</span>
            </div>}

            {todos.map(item => {
              return (showFinished || !item.isCompleted) && (
                <div key={item.id} className="group todo flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 hover:border-violet-100 ring-1 ring-transparent hover:ring-violet-100">
                  <div className='flex items-center gap-4 flex-1 break-all'>
                    <div className="relative flex items-center justify-center">
                      <input
                        name={item.id}
                        onChange={handleCheckbox}
                        type="checkbox"
                        checked={item.isCompleted}
                        className="peer appearance-none w-6 h-6 border-2 border-violet-200 rounded-lg checked:bg-violet-500 checked:border-violet-500 transition-all cursor-pointer"
                      />
                      <svg className="absolute w-4 h-4 text-white pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div className={`${item.isCompleted ? "line-through text-gray-400" : "text-gray-700"} font-medium text-lg transition-all`}>
                      {item.todo}
                    </div>
                  </div>

                  <div className="buttons flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity sm:translate-x-2 sm:group-hover:translate-x-0">
                    <button
                      onClick={(e) => handleEdit(e, item.id)}
                      className='p-2 text-violet-600 hover:bg-violet-50 rounded-lg transition-colors focus:ring-2 focus:ring-violet-200'
                      title="Edit"
                    >
                      <FaEdit size={20} />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, item.id)}
                      className='p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors focus:ring-2 focus:ring-rose-200'
                      title="Delete"
                    >
                      <MdDelete size={22} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
