import React, { useState } from 'react';
import type { Task, ColumnId } from '../types';
import Column from './Column';

interface BoardProps {
  tasks: Task[];
  searchQuery: string;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onMoveTask: (taskId: string, targetColumn: ColumnId) => void;
}

const COLUMNS: { id: ColumnId; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' }
];

const Board: React.FC<BoardProps> = ({ tasks, searchQuery, onUpdateTask, onDeleteTask, onMoveTask }) => {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    setDraggedTaskId(id);
    e.dataTransfer.effectAllowed = 'move';
    // Firefox requires some data to be set
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, columnId: ColumnId) => {
    e.preventDefault();
    if (draggedTaskId) {
      onMoveTask(draggedTaskId, columnId);
      setDraggedTaskId(null);
    }
  };

  return (
    <div className="board-layout">
      {COLUMNS.map(col => (
        <Column 
          key={col.id} 
          column={col} 
          tasks={filteredTasks.filter(t => t.columnId === col.id)}
          onUpdateTask={onUpdateTask}
          onDeleteTask={onDeleteTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          isDropTarget={draggedTaskId !== null}
        />
      ))}
    </div>
  );
};

export default Board;
