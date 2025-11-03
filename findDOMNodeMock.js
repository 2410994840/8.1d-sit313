// Mock for findDOMNode to handle React 19 compatibility
export function findDOMNode(component) {
  if (component && component.nodeType) {
    return component;
  }
  if (component && component.current) {
    return component.current;
  }
  return null;
}