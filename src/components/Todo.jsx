import { useSelector } from "react-redux";
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo,markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
    const todos = useSelector((state) => state.todos);
    console.log(todos);
        const dispatch = useDispatch();

    const deleteHandler = (id) => {
        console.log("delete task",id);
        dispatch(deleteTodo(id));
    }

    const markHandler = (id) => {
        console.log("task marked as done!", id);
        dispatch(markAsDone(id));
    }

    return (
        <>
            <h2>Todo List App</h2>
            <br />
            <AddForm />
            <ul>
                {todos.map((todo) => ( 
                    <li key={todo.id} style={{textDecoration: todo.isDone ? "line-through" : "none"}}>
                    {todo.task} 
                    &nbsp;&nbsp;<button style={{ marginLeft: "10px" }} onClick={() => deleteHandler(todo.id)}>Delete</button>
                    &nbsp;<button style={{ marginLeft: "10px" }} onClick={() => markHandler(todo.id)}>markAsDone</button></li>
                ))}
            </ul>
        </>
    );
}