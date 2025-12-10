# AramcoBus 3D Interactive Preview

An interactive 3D model viewer for the AramcoBus with clickable components including doors, tires, windows, and sensors. Each component displays detailed information about durability, maintenance history, and asset lifecycle.

## Features

- **Interactive 3D Visualization**: Explore the AramcoBus model from any angle
- **Clickable Components**: Select and inspect individual parts:
  - Doors (6 total)
  - Tires (8 total)
  - Windows (6 total)
  - Sensors (6 total)
- **Detailed Information Panel**:
  - Durability metrics
  - Lifecycle information
  - Maintenance history
  - Component-specific specifications
  - Fuel intake logs
- **Real-time Interaction**: Hover highlights and click selection
- **Responsive Design**: Works on different screen sizes

## Technology Stack

- **React 18.2.0** - UI framework
- **Three.js** - 3D graphics library
- **Webpack 5** - Module bundler
- **Babel** - JavaScript transpiler
- **CommonJS** - Module system

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. The project requires the glTF model file (`result.gltf`) and its binary (`result.bin`) to be in the project root. If not already present, extract the ZIP file:
   ```bash
   unzip result.zip
   ```

## Development

Start the development server with hot reload:

```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Build

Create a production build:

```bash
npm run build
```

Output files will be in the `dist/` directory.

## Project Structure

```
├── src/
│   ├── index.js                 # React entry point
│   ├── index.html               # HTML template
│   ├── App.js                   # Main app component
│   ├── AramcoBus3DViewer.js     # 3D viewer component
│   ├── ComponentInfoPanel.js    # Info panel component
│   ├── componentDetails.js      # Component data and specifications
│   └── styles.css               # Global styles
├── webpack.config.js            # Webpack configuration
├── .babelrc                      # Babel configuration
├── package.json                 # Dependencies and scripts
└── result.gltf / result.bin      # 3D model files
```

## Component Data

The application includes detailed specifications for all components:

### Doors
- Front, middle, and rear doors (left and right)
- Durability percentages
- Maintenance records
- Replacement dates

### Tires
- 8 tire positions (front, rear inner/outer)
- Tread depth and pressure
- Brand and model information
- Rotation history

### Windows
- Windshield and side windows
- Glass type specifications
- Seal and motor maintenance records

### Sensors
- GPS, temperature, door open sensors
- Fuel level and RPM sensors
- Odometer/distance sensor
- Accuracy and update frequency specs

### Fuel Logs
- Recent fuel intake records
- Dates, amounts, prices, and locations
- Mileage at each refueling

## Usage

1. **Start the application** - The 3D model loads automatically
2. **Rotate the view** - Use mouse to navigate the 3D space
3. **Hover over components** - Components highlight when you hover (cursor changes to pointer)
4. **Click a component** - Select it to view detailed information in the side panel
5. **Clear selection** - Use the "Clear Selection" button to reset
6. **View fuel logs** - Scroll in the info panel to see fuel intake history

## Interactive Components

Each component in the 3D scene is visually represented:
- **Doors**: Blue boxes positioned on the sides
- **Tires**: Black cylinders at wheel positions
- **Windows**: Transparent blue boxes (windshield, side windows, rear)
- **Sensors**: Colored spheres at various positions (GPS, temperature, fuel level, etc.)

## Styling

The application features a modern dark theme with:
- Deep blue background (#0f0f1e)
- Accent color (#4a90e2) for interactive elements
- Responsive layout that adapts to screen size
- Smooth transitions and hover effects

## License

This project is for AramcoBus 3D model visualization and asset management.
