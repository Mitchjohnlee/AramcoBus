# Development Guide - AramcoBus 3D Interactive Preview

## Architecture Overview

The application follows a modular React architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────┐
│              App.js (Main Container)                 │
├──────────────────┬──────────────────────────────────┤
│ AramcoBus3D      │  ComponentInfoPanel               │
│ Viewer           │  - Displays selected component    │
│                  │  - Shows durability metrics       │
│ - Loads glTF     │  - Maintenance history            │
│ - 3D Rendering   │  - Fuel logs                      │
│ - Component      │  - Specifications                 │
│   picking        │                                   │
│ - Scene setup    │                                   │
└──────────────────┴──────────────────────────────────┘
         ↓
    componentDetails.js
    (Data & Specifications)
```

## File Structure

### `/src`

#### `index.js`
- React entry point
- Initializes ReactDOM
- Loads global styles

#### `index.html`
- HTML template
- Root div for React mounting
- Imports styles and scripts

#### `App.js`
- Main application container
- Manages selected component state
- Renders the 3D viewer and info panel
- Coordinates component selection between views

#### `AramcoBus3DViewer.js`
- Three.js scene initialization and management
- Model loading (glTF/GLB format)
- Interactive component creation
- Raycasting for click detection
- Hover detection with visual feedback
- Camera controls and rendering loop

#### `ComponentInfoPanel.js`
- Displays detailed information for selected component
- Dynamic content based on component type
- Durability visualization
- Maintenance history presentation
- Component-specific specifications
- Fuel log display

#### `componentDetails.js`
- Central data store for all component specifications
- Component lists organized by type (doors, tires, windows, sensors)
- Maintenance records and history
- Fuel intake logs
- Specifications like durability, lifespan, etc.

#### `styles.css`
- Global styling
- Component-specific styles
- Responsive design
- Dark theme with accent colors

### Root Configuration Files

#### `webpack.config.js`
- Webpack bundler configuration
- Entry/output configuration
- Module loaders for JS, CSS, glTF, BIN
- HTML plugin configuration
- Dev server settings

#### `.babelrc`
- Babel transpiler configuration
- Preset for ES6+ → ES5
- React JSX preset with automatic runtime

#### `package.json`
- Project metadata
- Dependencies and dev dependencies
- NPM scripts (dev, build, preview)

#### `.gitignore`
- Git exclusions
- Node modules, dist, build
- IDE and OS files

## Key Concepts

### Component Selection Flow

1. **User hovers** → `mousemove` event → Raycaster checks intersections
2. **Highlight effect** → Selected object gets `emissive` color
3. **User clicks** → `click` event → Find component data
4. **Call callback** → `onComponentSelect` prop
5. **Update state** → App re-renders info panel
6. **Display info** → ComponentInfoPanel shows details

### 3D Scene Structure

```
Scene
├── Background (dark blue)
├── Lights
│   ├── AmbientLight (general illumination)
│   └── DirectionalLight (shadow casting)
├── Ground plane
├── Loaded glTF Model (AramcoBus)
└── Interactive Component Meshes
    ├── Door meshes (6)
    ├── Tire meshes (8)
    ├── Window meshes (6)
    └── Sensor meshes (6)
```

### Interactive Mesh Creation

Each component type creates its own visual geometry:

```javascript
// Example: Door creation
const doorGeom = new THREE.BoxGeometry(width, height, depth);
const doorMat = new THREE.MeshStandardMaterial({ color, metalness, roughness });
const doorMesh = new THREE.Mesh(doorGeom, doorMat);

// Critical: Store component data in userData
doorMesh.userData = { 
  componentId: door.id,      // Links to componentDetails
  componentType: 'door'
};

// Add to scene
scene.add(doorMesh);
```

## Extending the Application

### Adding a New Component Type

1. **Add to componentDetails.js**:
```javascript
module.exports = {
  // ... existing components
  newComponentType: [
    {
      id: 'component_id',
      name: 'Component Name',
      type: 'ComponentType',
      durability: 85,
      // ... other properties
    }
  ]
};
```

2. **Create visualization in AramcoBus3DViewer.js**:
```javascript
// In createComponentVisuals function
componentDetails.newComponentType.forEach((component, index) => {
  const geometry = new THREE.BoxGeometry(...);
  const material = new THREE.MeshStandardMaterial({...});
  const mesh = new THREE.Mesh(geometry, material);
  
  mesh.userData = { 
    componentId: component.id, 
    componentType: 'newComponentType' 
  };
  
  scene.add(mesh);
  componentMeshesRef.current.newComponentType = [];
  componentMeshesRef.current.newComponentType.push(mesh);
});
```

3. **Add display logic in ComponentInfoPanel.js**:
```javascript
component.type === 'ComponentType' &&
  React.createElement(
    'div',
    { className: 'info-section' },
    React.createElement('h3', null, 'Component Specifications'),
    // Display component-specific properties
  )
```

### Customizing Styles

#### Dark theme colors (in styles.css):
```css
--primary-dark: #0f0f1e;      /* Background */
--secondary-dark: #1a1a2e;    /* Cards */
--accent-color: #4a90e2;      /* Highlights */
--success-color: #4CAF50;     /* Operational */
--warning-color: #FF9800;     /* Maintenance */
--error-color: #F44336;       /* Error/Critical */
```

#### Component colors (in AramcoBus3DViewer.js):
```javascript
// Change door color
const doorMat = new THREE.MeshStandardMaterial({
  color: 0xFF0000  // Red instead of blue
});
```

### Modifying 3D Model Interaction

#### Change raycasting behavior:
```javascript
// In AramcoBus3DViewer.js handleMouseMove
raycasterRef.current.setFromCamera(mouseRef.current, camera);
const intersects = raycasterRef.current.intersectObjects(interactiveObjects);

// Add custom filtering
const filtered = intersects.filter(intersection => 
  !intersection.object.userData.hidden
);
```

#### Add camera controls:
Three.js includes OrbitControls for better camera manipulation:
```javascript
const { OrbitControls } = require('three/examples/jsm/controls/OrbitControls');

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate = true;
```

### Adding Real-time Data Integration

Update component details dynamically:
```javascript
const fetchComponentData = async () => {
  const response = await fetch('/api/components');
  const data = await response.json();
  setComponentDetails(data);
};

React.useEffect(() => {
  fetchComponentData();
  const interval = setInterval(fetchComponentData, 5000); // Update every 5s
  return () => clearInterval(interval);
}, []);
```

## Build Optimization

### Code Splitting
For large applications, split the bundle:
```javascript
// webpack.config.js
output: {
  filename: '[name].bundle.js',
  chunkFilename: '[name].chunk.js'
}
```

### Lazy Loading Modules
```javascript
const ComponentInfoPanel = React.lazy(() => 
  import('./ComponentInfoPanel')
);

// Use with Suspense
<React.Suspense fallback={<div>Loading...</div>}>
  <ComponentInfoPanel {...props} />
</React.Suspense>
```

## Debugging Tips

### Enable Source Maps
```javascript
// webpack.config.js
devtool: 'source-map'  // In development mode
```

### Console Logging in Three.js
```javascript
// Log raycasting results
console.log('Intersects:', intersects);

// Log scene structure
console.log(scene);
scene.traverse(child => console.log(child));
```

### React DevTools
Install React DevTools browser extension to inspect component state and props.

## Performance Considerations

### Memory Management
- Dispose of Three.js resources on unmount
- Dispose geometry, materials, textures explicitly
- Use renderer.dispose()

### Rendering Optimization
- Use `requestAnimationFrame` for smooth animation
- Enable frustum culling (default in Three.js)
- Use appropriate LOD (Level of Detail) for models

### Model Loading
- Consider using glTF compression (Draco)
- Use binary glTF (.glb) instead of separate JSON + binary
- Implement proper error handling

## Testing

Current project doesn't include test setup, but can be added:

```bash
npm install --save-dev jest @testing-library/react
```

Example test:
```javascript
// App.test.js
import { render } from '@testing-library/react';
import App from './App';

test('renders app header', () => {
  const { getByText } = render(<App />);
  expect(getByText(/AramcoBus/i)).toBeInTheDocument();
});
```

## Deployment

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to gh-pages branch

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "dev"]
```

### Static Hosting (Netlify, Vercel, etc.)
- Set build command: `npm run build`
- Set publish directory: `dist/`
- Deploy automatically on push

## Common Issues & Solutions

### Issue: glTF model not loading
**Solution**: Ensure result.gltf and result.bin are in public assets folder and webpack is configured to handle them.

### Issue: High CPU/GPU usage
**Solution**: Reduce model complexity, use frustum culling, disable shadows, optimize light count.

### Issue: Components not clickable
**Solution**: Verify componentMeshesRef is populated, check userData is set, verify raycaster setup.

### Issue: State not updating when selecting component
**Solution**: Ensure onComponentSelect callback is being called with data, check App.js state management.

## Resources

- Three.js Documentation: https://threejs.org/docs/
- React Documentation: https://react.dev
- glTF Specification: https://www.khronos.org/gltf/
- Webpack Documentation: https://webpack.js.org/
