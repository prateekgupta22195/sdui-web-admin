import React, { useState } from 'react';
import { CanvasArea } from '../../components/UIBuilder/components/drawing_board';
import PropertiesPanel from '../../components/UIBuilder/components/PropertiesPanel';
import { SidePanel } from '../../components/UIBuilder/components/sidepanel';
import { ComposeElement } from '../../components/UIBuilder/types';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [selectedElement, setSelectedElement] = useState<ComposeElement | null>(null);

  const handleElementSelect = (elementId: string, elements: ComposeElement[]) => {
    const element = elements.find(el => el.id === elementId) || null;
    setSelectedElement(element);
  };

  const handleElementUpdate = (updatedElement: ComposeElement) => {
    setSelectedElement(updatedElement);
  };

  return (
    <div className="dashboard">
      <SidePanel />
      <CanvasArea onElementSelect={handleElementSelect} onElementUpdate={handleElementUpdate} />
      <PropertiesPanel selectedElement={selectedElement} onElementUpdate={handleElementUpdate} />
    </div>
  );
};

export default Dashboard;