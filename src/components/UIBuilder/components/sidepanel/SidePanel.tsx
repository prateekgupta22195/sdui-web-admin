import React from 'react';
import './SidePanel.css';

interface ComposeElement {
  name: string;
  type: 'element' | 'layout';
  icon?: string;
}

const composeElements: ComposeElement[] = [
  // Elements
  { name: 'Text', type: 'element', icon: '📝' },
  { name: 'Button', type: 'element', icon: '🔘' },
  { name: 'TextField', type: 'element', icon: '⌨️' },
  { name: 'Image', type: 'element', icon: '🖼️' },
  { name: 'Icon', type: 'element', icon: '⭐' },
  // Layouts
  { name: 'Column', type: 'layout', icon: '📏' },
  { name: 'Row', type: 'layout', icon: '📐' },
  { name: 'Box', type: 'layout', icon: '⬜' },
  { name: 'Card', type: 'layout', icon: '🃏' },
  { name: 'Scaffold', type: 'layout', icon: '🏗️' },
];

const SidePanel: React.FC = () => {
  const handleDragStart = (event: React.DragEvent, element: ComposeElement) => {
    event.dataTransfer.setData('application/json', JSON.stringify({
      name: element.name,
      type: element.type
    }));
    event.dataTransfer.effectAllowed = 'copy';
  };

  const elements = composeElements.filter(el => el.type === 'element');
  const layouts = composeElements.filter(el => el.type === 'layout');

  return (
    <div className="side-panel">
      <h3>UI Builder</h3>

      <div className="panel-section">
        <h4>Elements</h4>
        <div className="elements-list">
          {elements.map((element) => (
            <div
              key={element.name}
              className="element-item"
              draggable
              onDragStart={(e) => handleDragStart(e, element)}
            >
              <span className="element-icon">{element.icon}</span>
              <span className="element-name">{element.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="panel-section">
        <h4>Layouts</h4>
        <div className="elements-list">
          {layouts.map((layout) => (
            <div
              key={layout.name}
              className="element-item"
              draggable
              onDragStart={(e) => handleDragStart(e, layout)}
            >
              <span className="element-icon">{layout.icon}</span>
              <span className="element-name">{layout.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SidePanel;
