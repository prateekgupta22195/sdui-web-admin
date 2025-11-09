import React, { useState } from 'react';
import BuilderMobile from './builder/BuilderMobile';
import PreviewMobile from './preview/PreviewMobile';
import './CanvasArea.css';
import { ComposeElement } from '../../types';

interface CanvasAreaProps {
  onElementSelect?: (elementId: string, elements: ComposeElement[]) => void;
  onElementUpdate?: (element: ComposeElement) => void;
}

const CanvasArea: React.FC<CanvasAreaProps> = ({ onElementSelect, onElementUpdate }) => {
  const [composedElements, setComposedElements] = useState<ComposeElement[]>([]);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  const handleElementAdded = (element: ComposeElement) => {
    setComposedElements(prev => [...prev, element]);
  };

  const handleElementSelect = (elementId: string) => {
    setSelectedElementId(elementId);
    if (onElementSelect) {
      onElementSelect(elementId, composedElements);
    }
  };

  const handleElementUpdate = (updatedElement: ComposeElement) => {
    setComposedElements(prev =>
      prev.map(el => el.id === updatedElement.id ? updatedElement : el)
    );
    if (onElementUpdate) {
      onElementUpdate(updatedElement);
    }
  };

  return (
    <div className="canvas-area">
      <div className="mobile-layouts-container">
        <BuilderMobile
          onElementAdded={handleElementAdded}
          onElementSelect={handleElementSelect}
          onElementUpdate={handleElementUpdate}
          composedElements={composedElements}
          selectedElementId={selectedElementId}
        />
        <PreviewMobile
          composedElements={composedElements}
          selectedElementId={selectedElementId}
          onElementSelect={handleElementSelect}
        />
      </div>
    </div>
  );
};

export default CanvasArea;
