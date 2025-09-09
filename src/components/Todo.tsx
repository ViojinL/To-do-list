import {MdDelete, MdEdit} from "react-icons/md";
import EditForm from "./EditForm";

interface TodoItem {
    id : number;
    content : string;
    isCompleted : boolean;
    isEditing : boolean; 
}

interface TodoProps {
    todo : TodoItem;
    deleteTodo : (id:number) => void;
    toggleComplete : (id:number) => void;
    editTodo : (id:number, newContent:string) => void;
    toggleIsEditing : (id:number) => void;  
}

function Todo({
    todo,
    deleteTodo,
    toggleComplete,
    editTodo,
    toggleIsEditing,
}:TodoProps) {
    return todo.isEditing ? (
        <EditForm todo={todo} editTodo={editTodo} />
    ) : (
        <div className={`todo ${todo.isCompleted ? "completed" : ""}`}>
            <p 
            onClick={() => toggleComplete(todo.id)}
            >
                {todo.content}
            </p>
            <div >
                <MdEdit 
                  style={{cursor:"pointer"}}
                  onClick={() => toggleIsEditing(todo.id)}
                />
                <MdDelete 
                  style={{cursor:"pointer",marginLeft:"8px"}}
                  onClick={() => deleteTodo(todo.id)}
                />
            </div>
        </div>
    )
}
export default Todo;