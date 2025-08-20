import React, { useState } from 'react';

interface Box {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  label: number;
}

interface WhiteboardProps {
  mode: 'create' | 'edit';
  boxes: Box[];
  setBoxes: React.Dispatch<React.SetStateAction<Box[]>>;
}

const Whiteboard: React.FC<WhiteboardProps> = ({ mode, boxes, setBoxes }) => {
  const [draggedBoxId, setDraggedBoxId] = useState<number | null>(null);
  const [resizingBoxId, setResizingBoxId] = useState<number | null>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Track if mouse is down for drag/resize
  const [mouseAction, setMouseAction] = useState<'none' | 'drag' | 'resize'>('none');

  const handleWhiteboardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only add box if not dragging or resizing and mouseAction is 'none' and mode is 'create'
    if (mode !== 'create') return;
    if (draggedBoxId !== null || resizingBoxId !== null || mouseAction !== 'none') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBoxes([
      ...boxes,
      {
        id: Date.now(),
        x,
        y,
        width: 100,
        height: 80,
        label: boxes.length + 1,
      },
    ]);
  };

  const handleMouseDown = (id: number, e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setDraggedBoxId(id);
    setMouseAction('drag');
    setOffset({
      x: e.clientX - e.currentTarget.offsetLeft,
      y: e.clientY - e.currentTarget.offsetTop,
    });
  };

  const handleResizeMouseDown = (id: number, e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setResizingBoxId(id);
    setMouseAction('resize');
    setResizeStart({ x: e.clientX, y: e.clientY });
  };

  const snap = (value: number) => Math.round(value / 10) * 10;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggedBoxId !== null) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left - offset.x;
      const y = e.clientY - rect.top - offset.y;
      setBoxes(boxes =>
        boxes.map(box =>
          box.id === draggedBoxId
            ? {
                ...box,
                x: snap(x + offset.x),
                y: snap(y + offset.y),
              }
            : box
        )
      );
    } else if (resizingBoxId !== null) {
      const dx = e.clientX - resizeStart.x;
      const dy = e.clientY - resizeStart.y;
      setResizeStart({ x: e.clientX, y: e.clientY });
      setBoxes(boxes =>
        boxes.map(box =>
          box.id === resizingBoxId
            ? {
                ...box,
                width: Math.max(40, snap(box.width + dx)),
                height: Math.max(30, snap(box.height + dy)),
              }
            : box
        )
      );
    }
  };

  const handleMouseUp = () => {
    setDraggedBoxId(null);
    setResizingBoxId(null);
    setMouseAction('none');
  };

  return (
    <div
      style={{
        width: '100%',
        height: '80vh',
        background: '#fff',
        border: '2px solid #ccc',
        position: 'relative',
        overflow: 'hidden',
        cursor: draggedBoxId || resizingBoxId ? 'grabbing' : 'crosshair',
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
            width: box.width,
            height: box.height,
            background: '#e0e0e0',
            border: '1px solid #888',
            borderRadius: 8,
            cursor: 'grab',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
            boxSizing: 'border-box',
          }}
          onMouseDown={e => {
            if (mode !== 'edit') return;
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const edgeThreshold = 10;
            // Check if pointer is near any edge
            const nearLeft = x < edgeThreshold;
            const nearRight = x > box.width - edgeThreshold;
            const nearTop = y < edgeThreshold;
            const nearBottom = y > box.height - edgeThreshold;
            if (nearLeft || nearRight || nearTop || nearBottom) {
              handleResizeMouseDown(box.id, e);
            } else {
              handleMouseDown(box.id, e);
            }
          }}
        >
          <span style={{ fontWeight: 'bold', fontSize: 18 }}>{box.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Whiteboard;
