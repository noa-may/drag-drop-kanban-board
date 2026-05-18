"use client";

import { useDraggable } from "@dnd-kit/core";

type TaskCardProps = {
  taskId: number;
  title: string;
  buttonText?: string;
  buttonColor?: string;
  onButtonClick?: () => void;
  onDelete?: () => void;
};

export default function TaskCard({
  taskId,
  title,
  buttonText,
  buttonColor,
  onButtonClick,
  onDelete
}: TaskCardProps) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform
  } = useDraggable({
    id: taskId
  });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`
      }
    : undefined;

  return (
<div
  ref={setNodeRef}
  style={style}
  {...listeners}
  {...attributes}
  className="bg-gray-200 p-3 rounded flex justify-between items-center cursor-grab"
>

      <span>{title}</span>

      <div className="flex gap-2">

        {buttonText && (
          <button
            onClick={onButtonClick}
            className={`${buttonColor} text-white px-3 py-1 rounded`}
          >
            {buttonText}
          </button>
        )}

        <button
          onClick={onDelete}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>

      </div>

    </div>
  );
}