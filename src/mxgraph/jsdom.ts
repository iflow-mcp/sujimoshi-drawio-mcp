import { JSDOM } from "jsdom";

const dom = new JSDOM();

(global as any).window = dom.window;
global.document = window.document;
global.XMLSerializer = window.XMLSerializer;
// Use Object.defineProperty to override read-only navigator property
Object.defineProperty(global, 'navigator', {
  value: window.navigator,
  writable: true,
  configurable: true
});
global.location = window.location;
global.DOMParser = window.DOMParser;
