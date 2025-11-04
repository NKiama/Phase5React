import { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    setTasks(['Buy milk', 'Study', 'Go gym']);
  }, []);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, newTask]);
      setNewTask('');
    }
  };

  const startEdit = (index) => {
    setEditingIndex(index);
    setEditText(tasks[index]);
  };

  const saveEdit = () => {
    if (editText.trim()) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex] = editText;
      setTasks(updatedTasks);
      setEditingIndex(null);
      setEditText('');
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditText('');
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Task List App</h1>
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter a new task"
      />
      <button onClick={addTask}>
        Add Task
      </button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index} style={{ display: 'flex' }}>
            {editingIndex === index ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={saveEdit}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                {task}
                <button onClick={() => startEdit(index)}>
                  Edit
                </button>
                <button onClick={() => deleteTask(index)}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

/*
Code Explanations:

1. import { useState, useEffect } from 'react'
   - Imports React hooks for state management and side effects.

2. function App() {
   - Defines the main App component.

3. const [tasks, setTasks] = useState([]);
   - State for the list of tasks.

4. const [newTask, setNewTask] = useState('');
   - State for the new task input.

5. const [editingIndex, setEditingIndex] = useState(null);
   - State to track which task is being edited.

6. const [editText, setEditText] = useState('');
   - State for the text in the edit input.

7. useEffect(() => {
     setTasks(['Buy milk', 'Study', 'Go gym']);
   }, []);
   - Initializes tasks with mock data on component mount.

8. const addTask = () => {
     if (newTask.trim()) {
       setTasks([...tasks, newTask]);
       setNewTask('');
     }
   };
   - Adds a new task to the list and clears the input.

9. const startEdit = (index) => {
     setEditingIndex(index);
     setEditText(tasks[index]);
   };
   - Starts editing a task by setting the index and loading the text.

10. const saveEdit = () => {
      if (editText.trim()) {
        const updatedTasks = [...tasks];
        updatedTasks[editingIndex] = editText;
        setTasks(updatedTasks);
        setEditingIndex(null);
        setEditText('');
      }
    };
    - Saves the edited task and resets editing state.

11. const cancelEdit = () => {
      setEditingIndex(null);
      setEditText('');
    };
    - Cancels editing and resets state.

12. const deleteTask = (index) => {
      setTasks(tasks.filter((_, i) => i !== index));
    };
    - Removes a task from the list by index.

13. return (
      <div>
        <h1>Task List App</h1>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task"
        />
        <button onClick={addTask}>
          Add Task
        </button>
        <ul>
          {tasks.map((task, index) => (
            <li key={index} style={{ display: 'flex' }}>
              {editingIndex === index ? (
                <>
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={saveEdit}>Save</button>
                  <button onClick={cancelEdit}>Cancel</button>
                </>
              ) : (
                <>
                  {task}
                  <button onClick={() => startEdit(index)}>
                    Edit
                  </button>
                  <button onClick={() => deleteTask(index)}>
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
    - Renders the UI with input, add button, and task list with edit and delete buttons.

14. export default App;
   - Exports the App component.
*/
