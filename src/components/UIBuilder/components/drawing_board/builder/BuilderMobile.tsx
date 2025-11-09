import React from 'react';
import MobileLayout from '../../drawing_board/MobileLayout';
import { ComposeElement } from '../../../types';

interface BuilderMobileProps {
  onElementAdded?: (element: ComposeElement) => void;
  onElementSelect?: (elementId: string) => void;
  onElementUpdate?: (element: ComposeElement) => void;
  composedElements?: ComposeElement[];
  selectedElementId?: string | null;
}

const BuilderMobile: React.FC<BuilderMobileProps> = ({
  onElementAdded,
  onElementSelect,
  onElementUpdate,
  composedElements = [],
  selectedElementId
}) => {
  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    // Add reasonable bounds to prevent elements from being dragged too far outside
    // Allow some negative space and overflow for better UX, but not unlimited
    const margin = 50; // Allow 50px margin outside the container
    x = Math.max(-margin, Math.min(x, rect.width + margin));
    y = Math.max(-margin, Math.min(y, rect.height + margin));

    try {
      // Check if it's an existing element being repositioned
      const elementId = event.dataTransfer.getData('text/plain');
      if (elementId) {
        const element = composedElements.find(el => el.id === elementId);
        if (element && onElementUpdate) {
          const updatedElement = {
            ...element,
            properties: {
              ...element.properties,
              x: x,
              y: y
            }
          };
          onElementUpdate(updatedElement);
          return;
        }
      }

      // Otherwise, it's a new element from the sidebar
      const data = event.dataTransfer.getData('application/json');
      const draggedElement = JSON.parse(data);

      if (draggedElement && draggedElement.name) {
        // Create a new element with default properties
        const newElement: ComposeElement = {
          id: `element-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          type: draggedElement.name as ComposeElement['type'],
          properties: {
            ...getDefaultProperties(draggedElement.name),
            x: x,
            y: y
          },
          children: []
        };

        if (onElementAdded) {
          onElementAdded(newElement);
        }
      }
    } catch (error) {
      console.error('Error handling drop:', error);
    }
  };

  const getDefaultProperties = (elementName: string) => {
    const defaults: Record<string, any> = {
      Text: { text: 'Sample Text', textColor: '#000000', padding: '8px', position: 'absolute', x: 10, y: 10 },
      Button: { text: 'Button', backgroundColor: '#2196f3', textColor: '#ffffff', padding: '8px 16px', position: 'absolute', x: 10, y: 10 },
      TextField: { text: 'Enter text...', backgroundColor: '#ffffff', textColor: '#000000', padding: '8px', position: 'absolute', x: 10, y: 10 },
      Image: { width: '100px', height: '100px', position: 'absolute', x: 10, y: 10 },
      Icon: { text: '⭐', textColor: '#000000', position: 'absolute', x: 10, y: 10 },
      Column: { padding: '16px', position: 'absolute', x: 10, y: 10 },
      Row: { padding: '16px', position: 'absolute', x: 10, y: 10 },
      Box: { backgroundColor: '#f5f5f5', padding: '16px', position: 'absolute', x: 10, y: 10 },
      Card: { backgroundColor: '#ffffff', padding: '16px', position: 'absolute', x: 10, y: 10 },
      Scaffold: { backgroundColor: '#ffffff', padding: '16px', position: 'absolute', x: 10, y: 10 }
    };
    return defaults[elementName] || {};
  };

  const renderElement = (element: ComposeElement) => {
    const props = element.properties;
    const isSelected = element.id === selectedElementId;
    const style: React.CSSProperties = {
      backgroundColor: props.backgroundColor,
      color: props.textColor,
      padding: props.padding,
      width: props.width,
      height: props.height,
      position: 'absolute',
      left: `${props.x || 0}px`,
      top: `${props.y || 0}px`,
      border: isSelected ? '2px solid #2196f3' : '1px dashed #ccc',
      cursor: 'move',
      userSelect: 'none'
    };

    const handleDragStart = (e: React.DragEvent) => {
      e.dataTransfer.setData('text/plain', element.id);
      e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragEnd = (e: React.DragEvent) => {
      // This will be handled by the drop zone
    };

    return (
      <div
        key={element.id}
        style={style}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClick={(e) => {
          e.stopPropagation();
          onElementSelect?.(element.id);
        }}
        title={`${element.type} - Click to select, drag to move`}
      >
        {props.text || element.type}
      </div>
    );
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    // Allow drop
  };

  return (
    <MobileLayout title="Builder" screenClassName="builder-screen">
      <div
        className="drop-zone"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {composedElements.length === 0 ? (
          <div className="drop-placeholder">
            <span className="drop-icon">📱</span>
            <p>Drag elements here to build your UI</p>
            <small className="drop-hint">Drop Compose elements from the side panel</small>
          </div>
        ) : (
          <div className="builder-elements">
            {composedElements.map(renderElement)}
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default BuilderMobile;
