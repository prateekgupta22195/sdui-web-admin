import React from 'react';
import MobileLayout from '../../drawing_board/MobileLayout';
import { ComposeElement } from '../../../types';

interface PreviewMobileProps {
  composedElements?: ComposeElement[];
  selectedElementId?: string | null;
  onElementSelect?: (elementId: string) => void;
}

const PreviewMobile: React.FC<PreviewMobileProps> = ({
  composedElements = [],
  selectedElementId,
  onElementSelect
}) => {
  const renderElement = (element: ComposeElement) => {
    const props = element.properties;
    const isSelected = element.id === selectedElementId;
    const style: React.CSSProperties = {
      backgroundColor: props.backgroundColor,
      color: props.textColor,
      padding: props.padding,
      borderRadius: props.borderRadius,
      width: props.width,
      height: props.height,
      position: 'absolute',
      left: `${props.x || 0}px`,
      top: `${props.y || 0}px`,
      border: isSelected ? '2px solid #2196f3' : 'none',
      cursor: 'pointer',
      userSelect: 'none'
    };

    return (
      <div
        key={element.id}
        style={style}
        onClick={() => onElementSelect?.(element.id)}
        title={`${element.type} - Click to select`}
      >
        {props.text || element.type}
      </div>
    );
  };

  return (
    <MobileLayout title="Preview" screenClassName="preview-screen">
      {composedElements.length > 0 ? (
        <div className="composed-ui">
          {composedElements.map(renderElement)}
        </div>
      ) : (
        <div className="preview-placeholder">
          <span className="preview-icon">👀</span>
          <p>Preview of your built UI will appear here</p>
          <small className="preview-hint">Build your UI in the Builder panel first</small>
        </div>
      )}
    </MobileLayout>
  );
};

export default PreviewMobile;
