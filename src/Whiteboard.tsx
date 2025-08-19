import React, { useState } from 'react';

interface Box {
  id: number;
  x: number;
  y: number;
}

const Whiteboard: React.FC = () => {
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [draggedBoxId, setDraggedBoxId] = useState<number | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleWhiteboardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only add box if not dragging
    if (draggedBoxId !== null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBoxes([...boxes, { id: Date.now(), x, y }]);
  };

  const handleMouseDown = (id: number, e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setDraggedBoxId(id);
    setOffset({
      x: e.clientX - e.currentTarget.offsetLeft,
      y: e.clientY - e.currentTarget.offsetTop,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggedBoxId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - offset.x;
    const y = e.clientY - rect.top - offset.y;
    setBoxes(boxes =>
      boxes.map(box =>
        box.id === draggedBoxId ? { ...box, x: x + offset.x, y: y + offset.y } : box
      )
    );
  };

  const handleMouseUp = () => {
    setDraggedBoxId(null);
  };

  return (
    <div
      style={{
        width: '100%',
        height: '500px',
        background: '#fff',
        border: '2px solid #ccc',
        position: 'relative',
        overflow: 'hidden',
        cursor: draggedBoxId ? 'grabbing' : 'crosshair',
      }}
      onClick={handleWhiteboardClick}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {boxes.map(box => (
        <div
          key={box.id}
          style={{
            position: 'absolute',
            left: box.x,
            top: box.y,
            width: 80,
            height: 60,
            background: '#e0e0e0',
            border: '1px solid #888',
            borderRadius: 8,
            cursor: 'grab',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
          }}
          onMouseDown={e => handleMouseDown(box.id, e)}
        >
          Box
        </div>
      ))}
    </div>
  );
};

export default Whiteboard;
