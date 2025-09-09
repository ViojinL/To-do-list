import { useState } from "react";

interface TodoItem {
  id: number;
  content: string;
  isCompleted: boolean;
  isEditing: boolean;
}

// 定义 EditForm 组件 props 的类型
interface EditFormProps {
  todo: TodoItem;
  editTodo: (id: number, newContent: string) => void;
}

function EditForm({todo,editTodo}:EditFormProps){
    const [content,setContent] = useState(todo.content);
    const handleSubmit = (e:React.FormEvent) => {
        e.preventDefault();
        editTodo(todo.id,content);
    };
    return (
        <form className="create-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="编辑待办事项"
                value={content} 
                onChange={e => setContent(e.target.value)} 
                required 
            />
            <button type="submit">保存</button>
        </form>
    );
}

export default EditForm;