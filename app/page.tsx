"use client";

import { useState, useEffect } from "react";
import TaskCard from "../components/TaskCard";
import { DndContext } from "@dnd-kit/core";
import DroppableColumn from "../components/DroppableColumn";

export default function Home() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Finish interview prep",
      status: "todo"
    },
    {
      id: 2,
      title: "Learn Next.js",
      status: "inprogress"
    }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState("");

  //helper function to move tasks instead of repeating update blocks
  function moveTask(taskId: number, newStatus: string) {

  const updatedTasks = tasks.map(task => {

    if (task.id === taskId) {
      return {
        ...task,
        status: newStatus
      };
    }

    return task;

  });

    setTasks(updatedTasks);

}

  //helper function to delete tasks
  function deleteTask(taskId: number) {

  const filteredTasks = tasks.filter(
    task => task.id !== taskId
  );

  setTasks(filteredTasks);

}

// helper function to handle the end of a drag
function handleDragEnd(event: any) {

  const { active, over } = event;

  if (!over) return;

  moveTask(active.id, over.id);

}


  // Check Browser Storage----------------------
  // If tasks exist load them into state
useEffect(() => {

  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }

}, []);

//----------------

// Save tasks whenever tasks change
useEffect(() => {

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}, [tasks]);

//----------------

  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">

      <h1 className="text-4xl font-bold mb-6">
        Kanban Board
      </h1>

      <DndContext
  onDragEnd={handleDragEnd}
>

<div className="grid grid-cols-3 gap-6">

{/* TODO COLUMN */}
<DroppableColumn
  id="todo"
  title="Todo"
>

  {tasks
    .filter(task => task.status === "todo")
    .map(task => (

      <TaskCard
      key={task.id}
      taskId={task.id}
        
        title={task.title}
        buttonText="Start"
        buttonColor="bg-yellow-500"

        onButtonClick={() => {
          moveTask(task.id, "inprogress");
        }}

        onDelete={() => {
          deleteTask(task.id);
        }}
      />

    ))}

  <input
    type="text"
    value={newTaskTitle}
    onChange={(e) => setNewTaskTitle(e.target.value)}

    onKeyDown={(e) => {

      if (e.key === "Enter") {

        const newTask = {
          id: Date.now(),
          title: newTaskTitle,
          status: "todo"
        };

        setTasks([...tasks, newTask]);

        setNewTaskTitle("");

      }

    }}

    placeholder="Enter task..."
    className="w-full border p-2 rounded mt-4"
  />

  <button
    onClick={() => {

      const newTask = {
        id: Date.now(),
        title: newTaskTitle,
        status: "todo"
      };

      setTasks([...tasks, newTask]);

      setNewTaskTitle("");

    }}
    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
  >
    Add Task
  </button>

</DroppableColumn>

        {/* IN PROGRESS COLUMN */}
<DroppableColumn
  id="inprogress"
  title="In Progress"
>
         



            {tasks
              .filter(task => task.status === "inprogress")
              .map(task => (

              <TaskCard
              key={task.id}
  taskId={task.id}
  title={task.title}
  buttonText="Complete"
  buttonColor="bg-green-600"

  //update done column 
  onButtonClick={() => {
  moveTask(task.id, "done");
}}

onDelete={() => {
  deleteTask(task.id);
}}
/>
           

              ))}

          

        </DroppableColumn>

       {/* DONE COLUMN */}
<DroppableColumn
  id="done"
  title="Done"
>

  {tasks
    .filter(task => task.status === "done")
    .map(task => (

      <TaskCard
      key={task.id}
        taskId={task.id}
        title={task.title}

        onDelete={() => {
          deleteTask(task.id);
        }}
      />

    ))}

</DroppableColumn>

</div>

</DndContext>

    </main>
  );
}