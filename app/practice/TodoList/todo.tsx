import { useState } from 'react';

export function Todo() {
  const [newEntry, setNewEntry] = useState();
  const [tasks, setTasks] = useState([]);

  const taskList = tasks.length ? tasks.map(task => (<div>{task}</div>)) : (<p>Good job! There are no more tasks.</p>);

  function handleEntryChange(e) {
    setNewEntry(e.target.value);
  }

  function addNewTask() {
    setTasks([
      ...tasks,
      newEntry
    ]);
    setNewEntry("");
  }

  return (
    <div>
      <input type="text" value={newEntry} onChange={handleEntryChange} />
      <input type="button" value="Add task" onClick={addNewTask} />
      <div>
        <p>Todo List</p>
        {taskList}
      </div>
    </div>
  )
}