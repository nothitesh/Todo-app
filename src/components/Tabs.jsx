export function Tabs (props) {
    const tabs = ["All", "Open", "Completed"]
    const { todos, selectedTab, setSelectedTab } = props

    return (
        <nav className="tab-container">
            {tabs.map((tab, tabIndex) => {
                const numOfTodos = tab === "All" ? todos.length : 
                                   tab === "Open" ? todos.filter((val => !val.complete)).length : 
                                   todos.filter((val => val.complete)).length
                return (
                    <button onClick={() => {setSelectedTab(tab)}} key={tabIndex} className={"tab-button " + (tab === selectedTab ? "tab-selected" : " ")}>
                        <h4>{tab} <span>({numOfTodos})</span></h4>
                    </button>
                )
            })}
        </nav>
        )
}