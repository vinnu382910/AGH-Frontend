import React from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import TaskCard from "./TaskCard";
import api from "../api/api";

const KanbanBoard = ({ tasks, setTasks, user }) => {
  const columns = ["To Do", "In Progress", "Done"];

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;
    const draggedTask = tasks.find((t) => t._id === draggableId);

    // interns can only move their own tasks
    if (user.role === "intern" && draggedTask.assignedUserId !== user.id) return;

    if (source.droppableId !== destination.droppableId) {
      const updatedTasks = tasks.map((task) =>
        task._id === draggableId ? { ...task, status: destination.droppableId } : task
      );
      setTasks(updatedTasks);

      try {
        await api.patch(
          `/api/tasks/${draggableId}/status`,
          { status: destination.droppableId },
          { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
        );
      } catch (err) {
        console.error("Error updating task status", err);
      }
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="kanban-board">
        {columns.map((col) => (
          <Droppable droppableId={col} key={col}>
            {(provided) => (
              <div className="kanban-column" ref={provided.innerRef} {...provided.droppableProps}>
                <h3>{col}</h3>
                {tasks
                  .filter((t) => t.status === col)
                  .map((task, index) => (
                    <Draggable
                      key={task._id}
                      draggableId={task._id}
                      index={index}
                      isDragDisabled={
                        user.role === "intern" && task.assignedUserId !== user.id
                      }
                    >
                      {(provided) => (
                        <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                          <TaskCard task={task} />
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
