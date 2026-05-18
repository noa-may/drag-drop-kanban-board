"use client";

import { useDroppable } from "@dnd-kit/core";

type DroppableColumnProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export default function DroppableColumn({
  id,
  title,
  children
}: DroppableColumnProps) {

  const { setNodeRef } = useDroppable({
    id: id
  });

  return (
    <div
      ref={setNodeRef}
      className="bg-white p-4 rounded shadow min-h-[300px]"
    >

      <h2 className="text-xl font-semibold mb-4">
        {title}
      </h2>

      <div className="space-y-3">
        {children}
      </div>

    </div>
  );
}