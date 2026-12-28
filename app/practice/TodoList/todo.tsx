import { useState } from 'react';

interface Task {
  id: number;
  description: string;
  completed: boolean;
}

class Task {
  id: number;
  description: string;
  completed: boolean;

  constructor(id: number, description: string, completed: boolean=false) {
    this.id = id;
    this.description = description;
    this.completed = completed;
  }
}

export function Todo() {
  const [newEntry, setNewEntry] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentId, setCurrentId] = useState<number>(0);

  function handleEntryChange(e) {
    setNewEntry(e.target.value);
  }

  function addNewTask() {
    const newTask: Task = new Task(currentId, newEntry, false);
    setTasks([
      ...tasks,
      newTask
    ]);
    setNewEntry("");
    setCurrentId(currentId + 1); // increment the current id
  }

  function toggleCompletion(e, currentTask) {
    const updatedTasks = tasks.map(task => {
      if (task.id === currentTask.id) {
        return new Task(task.id, task.description, !task.completed);
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  const taskList = (() => {
    if (tasks.length) {
      return tasks.map(task => {
        const taskId = `task_${task.id}`;
        const classNames = [
          "task__label",
          task.completed && 'task__label--completed'
        ].filter(Boolean).join(' ');
        return (
          <div key={task.id} className="task">
            <input
              type="checkbox"
              id={taskId}
              name="task"
              value={task.description}
              onChange={e => toggleCompletion(e, task)}
              checked={task.completed}
            />
            <label htmlFor={taskId} className={classNames}>{task.description}</label>
            <input type="button" value="Delete" className="task__delete-btn" />
          </div>
        );
      });
    }
    return <p>Good job! There are no more tasks.</p>;
  })();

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