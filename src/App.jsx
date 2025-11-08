import { Header } from "./components/Header"
import { Tabs } from "./components/Tabs"
import { TodoCard } from "./components/TodoCard"
import { TodoInput } from "./components/TodoInput"
import { TodoList } from "./components/TodoList"
import './index.css'
import './fanta.css'
import { useState, useEffect } from "react"


function App() {

  
  const [todos, setTodos] = useState([{input: "Hello! Add your first task!", complete: false}])
  const [selectedTab, setSelectedTab] = useState("Open") 
  
  
  function handleAddTodo (newTodo) {
    const newTodoList = [...todos, {input: newTodo, complete: false}]
    setTodos(newTodoList)
    handleSavedData(newTodoList)
  }

  function handleCompleteTodo (index) {
  // To update, edit, or modify
    let newTodoList = [...todos]
    let completedTodo = todos[index]
    completedTodo["complete"] = true
    newTodoList[index] = completedTodo 
    setTodos(newTodoList)
    handleSavedData(newTodoList)
  }

  function handleDeleteTodo (index) {
    const newTodoList = todos.filter((val, valIndex) => {
    return valIndex !== index
    })
    setTodos(newTodoList)
    handleSavedData(newTodoList)
  }

  function handleSavedData (currTodos) {
   localStorage.setItem("todo-app", JSON.stringify({ todos: currTodos}))
  }


  useEffect(() => {
    if (!localStorage || !localStorage.getItem("todo-app")) {return} 
    let db = JSON.parse(localStorage.getItem("todo-app"))
    setTodos(db.todos)
  }, [])

  return (
   <>
    <Header todos={todos} />
    <Tabs todos={todos} selectedTab={selectedTab} setSelectedTab={setSelectedTab}/>
    <TodoList handleCompleteTodo={handleCompleteTodo} handleDeleteTodo={handleDeleteTodo} selectedTab={selectedTab} todos={todos} />
    <TodoInput handleAddTodo={handleAddTodo}/>
   </>
   )
}

export default App