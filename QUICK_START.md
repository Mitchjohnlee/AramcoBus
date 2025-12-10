# Quick Start Guide - AramcoBus 3D Interactive Preview

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will automatically open in your browser at `http://localhost:3000`

### 3. Interact with the Model
- **Rotate View**: Click and drag with your mouse to rotate the 3D scene
- **Hover Over Components**: Components highlight when you hover your cursor over them
- **Click to Select**: Click any component to view its detailed information
- **View Details**: The right panel shows all component information
- **Clear Selection**: Use the "Clear Selection" button to deselect

## Available Components to Inspect

### 🚪 Doors (6 total)
- Front Left Door
- Front Right Door
- Middle Left Door
- Middle Right Door
- Rear Left Door
- Rear Right Door

Each door shows:
- Durability percentage
- Maintenance history
- Expected replacement date
- Current operational status

### 🛞 Tires (8 total)
- 2 Front tires
- 4 Rear tires (inner and outer on each side)

Each tire shows:
- Tread depth
- Current pressure
- Brand and model
- Rotation history
- Expected replacement date

### 🪟 Windows (6 total)
- Front windshield
- Driver side window
- Passenger side window
- Middle left window
- Middle right window
- Rear window

Each window shows:
- Glass type (laminated, tempered, etc.)
- Seal and motor maintenance
- Installation date
- Durability status

### 📡 Sensors (6 total)
- GPS Tracking Sensor
- Interior Temperature Sensor
- Door Open Sensor
- Fuel Level Sensor
- Engine RPM Sensor
- Odometer/Distance Sensor

Each sensor shows:
- Accuracy specifications
- Update frequency
- Current readings
- Calibration history
- Expected replacement date

## Building for Production

To create a production-ready build:

```bash
npm run build
```

The compiled files will be in the `dist/` directory:
- `dist/index.html` - Main HTML file
- `dist/bundle.js` - Bundled JavaScript (includes all code and dependencies)

You can then deploy the `dist/` directory to any web server.

## Key Features

### Visual Indicators
- **Color coding**: Different component types have distinct colors
  - Doors: Blue boxes
  - Tires: Black cylinders
  - Windows: Transparent blue boxes
  - Sensors: Colored spheres
  
- **Durability bars**: Visual representation of component health
  - Green (90-100%): Excellent condition
  - Light green (75-89%): Good condition
  - Yellow (60-74%): Fair condition
  - Orange (40-59%): Needs attention soon
  - Red (below 40%): Needs immediate maintenance

- **Status badges**: Shows current operational status
  - Operational
  - Needs Maintenance
  - Needs Attention

### Information Panel
The right sidebar displays:
1. Component identification and status
2. Durability metrics
3. Lifecycle information (lifespan, replacement dates)
4. Complete maintenance history
5. Component-specific specifications
6. Recent fuel intake logs (for fuel sensor and fleet management)

## Troubleshooting

### Application won't start
Make sure Node.js and npm are installed:
```bash
node --version
npm --version
```

### 3D model won't load
The project requires the glTF model files:
- `result.gltf` (model definition)
- `result.bin` (binary geometry data)

These should be in the root directory. If they're missing or compressed:
```bash
unzip result.zip
```

### Port 3000 is already in use
The dev server will try the next available port, or you can specify a different port:
```bash
webpack serve --mode development --port 3001
```

## CommonJS Implementation

This project uses CommonJS (CJS) module syntax throughout:
- All React components use `module.exports`
- Imports use `require()` statements
- Webpack handles the bundling with proper CJS support

This makes it compatible with Node.js and traditional build environments.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Requires WebGL support

## Performance Notes

- The 3D model is quite detailed (2.2M+ vertices)
- Modern GPUs recommended for smooth performance
- The application uses GPU acceleration via Three.js
- Hover detection uses raycasting for accurate component selection

## Technical Details

- **Framework**: React 18.2.0
- **3D Engine**: Three.js 0.160.0
- **Bundler**: Webpack 5
- **Transpiler**: Babel 7
- **Module System**: CommonJS
- **3D Model Format**: glTF 2.0

## Next Steps

- Explore the `src/` directory to understand the component structure
- Check `src/componentDetails.js` to modify component specifications
- Customize styles in `src/styles.css`
- Extend functionality in the React components
