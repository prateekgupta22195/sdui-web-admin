export interface ElementProperties {
  text?: string;
  backgroundColor?: string;
  textColor?: string;
  padding?: string;
  width?: string;
  height?: string;
  borderRadius?: string;
  position?: 'absolute' | 'relative';
  x?: number;
  y?: number;
  // Add more properties as needed
}

export interface ComposeElement {
  id: string;
  type: 'Text' | 'Button' | 'TextField' | 'Image' | 'Icon' | 'Column' | 'Row' | 'Box' | 'Card' | 'Scaffold';
  properties: ElementProperties;
  children?: ComposeElement[];
}
