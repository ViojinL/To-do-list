import { useState } from 'react';
import Todo from './Todo';
import CreateForm from './CreateForm';

function TodoWrapper() {
  const [todos, setTodos] = useState([
    {
      content: '学习',
      id: Math.random(),
      isCompleted: false,
      isEditing: false,
    },
    {
      content: '打游戏',
      id: Math.random(),
      isCompleted: false,
      isEditing: false,
    },
  ]);

  const addTodo = (content: string) => {
    setTodos([
      ...todos,
      { content, id: Math.random(), isCompleted: false, isEditing: false },
    ]);
  };
  const deleteTodo = (id: number) => {
    setTodos(
      todos.filter(todo => {
        return todo.id !== id;
      })
    );
  };

  const toggleComplete = (id: number) => {
    setTodos(
      todos.map(todo => {
        return todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted }
          : todo;
      })
    );
  };

  const toggleIsEditing = (id: number) => {
    setTodos(
      todos.map(todo => {
        return todo.id === id
          ? { ...todo, isEditing: !todo.isEditing }
          : todo;
      })
    );
  };

  const editTodo = (id: number, newContent: string) => {
    setTodos(
      todos.map(todo => {
        return todo.id === id
          ? { ...todo, content: newContent, isEditing: false }
          : todo;
      })
    );
  };
  return (
    <div className="wrapper">
      <h1>待办事项</h1>
      <CreateForm addTodo={addTodo} />
      {todos.map(todo => {
        return (
          <Todo
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            editTodo={editTodo}
            toggleIsEditing={toggleIsEditing}
          />
        );
      })}
    </div>
  );
}

export default TodoWrapper;
