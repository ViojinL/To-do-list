import { useState } from 'react';

interface CreateFormProps {
  addTodo: (content: string) => void;
}

function CreateForm({ addTodo }: CreateFormProps) {
  const [content, setContent] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(content);
    setContent('');
  };
  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="请输入待办事项"
        required
      />
      <button type="submit">添加</button>
    </form>
  );
}
export default CreateForm;
