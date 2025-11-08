export function Header (props) {

    const { todos } = props
    const todosLength = todos.length
    const isTodosPlural = todosLength != 1 ? "tasks" : "task"
    return (
      
        <header>
            <h1 className="text-gradient">You have {todosLength} open {isTodosPlural}.</h1>
        </header>)
}