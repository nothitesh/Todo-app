import { TodoCard } from "./TodoCard";


export function TodoList (props) {
    const { todos, selectedTab } = props
    const filterTodoList = selectedTab === "All" ? todos : 
                            selectedTab === "Open" ? todos.filter((val => !val.complete)) : 
                            todos.filter((val => val.complete))
    return (
    <>
    {filterTodoList.map((todo, todoIndex) => {

     return (
        <TodoCard key={todoIndex} todo={todo} {...props} todoIndex={todos.findIndex(val => val.input == todo.input)}/>
    )
    })
    }

    </>
    )
}
