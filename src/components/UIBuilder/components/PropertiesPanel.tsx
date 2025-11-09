import React from 'react';
import { ComposeElement } from '../types';
import './PropertiesPanel.css';

interface PropertiesPanelProps {
  selectedElement?: ComposeElement | null;
  onElementUpdate?: (element: ComposeElement) => void;
}

const PropertiesPanel: React.FC<PropertiesPanelProps> = ({ selectedElement, onElementUpdate }) => {
  const handlePropertyChange = (property: string, value: string) => {
    if (!selectedElement || !onElementUpdate) return;

    // Convert numeric properties to numbers
    const numericProperties = ['x', 'y'];
    const processedValue = numericProperties.includes(property) ? parseFloat(value) || 0 : value;

    const updatedElement = {
      ...selectedElement,
      properties: {
        ...selectedElement.properties,
        [property]: processedValue
      }
    };

    onElementUpdate(updatedElement);
  };

  const renderPropertyInput = (label: string, property: string, value: string = '', type: 'text' | 'color' = 'text') => (
    <div className="property-item">
      <label>{label}:</label>
      <input
        type={type}
        value={value}
        onChange={(e) => handlePropertyChange(property, e.target.value)}
      />
    </div>
  );

  if (!selectedElement) {
    return (
      <div className="properties-panel">
        <h3>Properties</h3>
        <div className="no-selection">
          <p>Select an element to edit its properties</p>
        </div>
      </div>
    );
  }

  const props = selectedElement.properties;

  return (
    <div className="properties-panel">
      <h3>Properties</h3>
      <div className="element-info">
        <strong>{selectedElement.type}</strong>
      </div>

      <div className="properties-list">
        {(selectedElement.type === 'Text' || selectedElement.type === 'Button' || selectedElement.type === 'TextField' || selectedElement.type === 'Icon') && (
          renderPropertyInput('Text', 'text', props.text)
        )}

        {renderPropertyInput('Background Color', 'backgroundColor', props.backgroundColor, 'color')}
        {renderPropertyInput('Text Color', 'textColor', props.textColor, 'color')}
        {renderPropertyInput('Padding', 'padding', props.padding)}
        {renderPropertyInput('Border Radius', 'borderRadius', props.borderRadius)}
        {renderPropertyInput('Width', 'width', props.width)}
        {renderPropertyInput('Height', 'height', props.height)}
        {renderPropertyInput('Position X', 'x', props.x?.toString() || '0')}
        {renderPropertyInput('Position Y', 'y', props.y?.toString() || '0')}
      </div>
    </div>
  );
};

export default PropertiesPanel;
