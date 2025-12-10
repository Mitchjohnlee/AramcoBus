const React = require('react');
const THREE = require('three');
const componentDetails = require('./componentDetails');

const AramcoBus3DViewer = React.forwardRef(({ onComponentSelect }, ref) => {
  const containerRef = React.useRef(null);
  const sceneRef = React.useRef(null);
  const cameraRef = React.useRef(null);
  const rendererRef = React.useRef(null);
  const raycasterRef = React.useRef(new THREE.Raycaster());
  const mouseRef = React.useRef(new THREE.Vector2());
  const modelRef = React.useRef(null);
  const componentMeshesRef = React.useRef({});
  const highlightedObjectRef = React.useRef(null);

  React.useEffect(() => {
    if (!containerRef.current) return;

    // Initialize scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a1a2e);
    sceneRef.current = scene;

    // Initialize camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 3);
    camera.lookAt(0, 1, 0);
    cameraRef.current = camera;

    // Initialize renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 7);
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Add ground
    const groundGeometry = new THREE.PlaneGeometry(20, 20);
    const groundMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Load glTF model
    const GLTFLoader = require('three/examples/jsm/loaders/GLTFLoader').GLTFLoader;
    const loader = new GLTFLoader();

    loader.load(
      './result.gltf',
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(3, 3, 3);
        model.position.y = 0;
        scene.add(model);
        modelRef.current = model;

        // Setup interactive meshes
        setupInteractiveMeshes(model);

        // Make all model meshes cast shadows
        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
      },
      undefined,
      (error) => {
        console.error('Error loading model:', error);
      }
    );

    // Create visual representations for components
    createComponentVisuals(scene);

    // Handle mouse events
    const handleMouseMove = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, camera);

      // Get all interactive objects
      const interactiveObjects = Object.values(componentMeshesRef.current).flat();
      const intersects = raycasterRef.current.intersectObjects(interactiveObjects);

      // Reset previous highlight
      if (highlightedObjectRef.current) {
        highlightedObjectRef.current.material.emissive.setHex(0x000000);
      }

      // Highlight hovered object
      if (intersects.length > 0) {
        const intersected = intersects[0].object;
        intersected.material.emissive.setHex(0x444444);
        highlightedObjectRef.current = intersected;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        highlightedObjectRef.current = null;
        renderer.domElement.style.cursor = 'default';
      }
    };

    const handleMouseClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, camera);

      // Get all interactive objects
      const interactiveObjects = Object.values(componentMeshesRef.current).flat();
      const intersects = raycasterRef.current.intersectObjects(interactiveObjects);

      if (intersects.length > 0) {
        const clickedMesh = intersects[0].object;
        const componentId = clickedMesh.userData.componentId;
        const componentType = clickedMesh.userData.componentType;

        // Find and send component details
        const allComponents = {
          ...componentDetails,
          doors: componentDetails.doors,
          tires: componentDetails.tires,
          windows: componentDetails.windows,
          sensors: componentDetails.sensors
        };

        let selectedComponent = null;
        for (const type in allComponents) {
          if (Array.isArray(allComponents[type])) {
            selectedComponent = allComponents[type].find((c) => c.id === componentId);
            if (selectedComponent) break;
          }
        }

        if (selectedComponent && onComponentSelect) {
          onComponentSelect(selectedComponent);
        }
      }
    };

    const handleWindowResize = () => {
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    // Event listeners
    renderer.domElement.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('click', handleMouseClick);
    window.addEventListener('resize', handleWindowResize);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      renderer.domElement.removeEventListener('mousemove', handleMouseMove);
      renderer.domElement.removeEventListener('click', handleMouseClick);
      window.removeEventListener('resize', handleWindowResize);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [onComponentSelect]);

  const createComponentVisuals = (scene) => {
    // Doors visualization
    componentDetails.doors.forEach((door, index) => {
      const doorGeom = new THREE.BoxGeometry(0.15, 0.5, 0.05);
      const doorMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a8e,
        metalness: 0.3,
        roughness: 0.6
      });
      const doorMesh = new THREE.Mesh(doorGeom, doorMat);
      doorMesh.castShadow = true;
      doorMesh.receiveShadow = true;

      const xPos = index % 2 === 0 ? -0.6 : 0.6;
      const zPos = -0.8 + (Math.floor(index / 2) * 0.6);
      doorMesh.position.set(xPos, 1, zPos);
      doorMesh.userData = { componentId: door.id, componentType: 'door' };

      scene.add(doorMesh);
      if (!componentMeshesRef.current.doors) componentMeshesRef.current.doors = [];
      componentMeshesRef.current.doors.push(doorMesh);
    });

    // Tires visualization
    componentDetails.tires.forEach((tire, index) => {
      const tireGeom = new THREE.CylinderGeometry(0.25, 0.25, 0.15, 16);
      const tireMat = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        metalness: 0.1,
        roughness: 0.8
      });
      const tireMesh = new THREE.Mesh(tireGeom, tireMat);
      tireMesh.castShadow = true;
      tireMesh.receiveShadow = true;
      tireMesh.rotation.z = Math.PI / 2;

      const positions = [
        [-0.4, 0.25, 0.9],
        [0.4, 0.25, 0.9],
        [-0.4, 0.25, -0.9],
        [0.4, 0.25, -0.9],
        [-0.5, 0.25, 0.6],
        [0.5, 0.25, 0.6],
        [-0.5, 0.25, -0.6],
        [0.5, 0.25, -0.6]
      ];

      if (index < positions.length) {
        tireMesh.position.set(...positions[index]);
      }

      tireMesh.userData = { componentId: tire.id, componentType: 'tire' };
      scene.add(tireMesh);
      if (!componentMeshesRef.current.tires) componentMeshesRef.current.tires = [];
      componentMeshesRef.current.tires.push(tireMesh);
    });

    // Windows visualization
    componentDetails.windows.forEach((window_, index) => {
      const windowGeom = new THREE.BoxGeometry(0.2, 0.3, 0.02);
      const windowMat = new THREE.MeshStandardMaterial({
        color: 0x4488ff,
        metalness: 0.8,
        roughness: 0.1,
        transparent: true,
        opacity: 0.7
      });
      const windowMesh = new THREE.Mesh(windowGeom, windowMat);
      windowMesh.castShadow = true;

      const positions = [
        [0, 1.3, 0.9],
        [-0.35, 1.2, 0.85],
        [0.35, 1.2, 0.85],
        [-0.4, 1.2, 0.3],
        [0.4, 1.2, 0.3],
        [0, 1.1, -0.85]
      ];

      if (index < positions.length) {
        windowMesh.position.set(...positions[index]);
      }

      windowMesh.userData = { componentId: window_.id, componentType: 'window' };
      scene.add(windowMesh);
      if (!componentMeshesRef.current.windows) componentMeshesRef.current.windows = [];
      componentMeshesRef.current.windows.push(windowMesh);
    });

    // Sensors visualization
    componentDetails.sensors.forEach((sensor, index) => {
      const sensorGeom = new THREE.SphereGeometry(0.1, 8, 8);
      const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
      const sensorMat = new THREE.MeshStandardMaterial({
        color: colors[index % colors.length],
        metalness: 0.6,
        roughness: 0.3,
        emissive: colors[index % colors.length],
        emissiveIntensity: 0.3
      });
      const sensorMesh = new THREE.Mesh(sensorGeom, sensorMat);
      sensorMesh.castShadow = true;
      sensorMesh.receiveShadow = true;

      const positions = [
        [0, 1.6, 0],
        [-0.6, 1.5, 0.8],
        [0.6, 1.5, 0.8],
        [0, 0.5, 0.95],
        [0, 0.8, -0.9],
        [0, 1.8, 0.5]
      ];

      if (index < positions.length) {
        sensorMesh.position.set(...positions[index]);
      }

      sensorMesh.userData = { componentId: sensor.id, componentType: 'sensor' };
      scene.add(sensorMesh);
      if (!componentMeshesRef.current.sensors) componentMeshesRef.current.sensors = [];
      componentMeshesRef.current.sensors.push(sensorMesh);
    });
  };

  const setupInteractiveMeshes = (model) => {
    // Additional setup for model meshes if needed
  };

  return React.createElement('div', {
    ref: containerRef,
    style: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      backgroundColor: '#1a1a2e'
    }
  });
});

AramcoBus3DViewer.displayName = 'AramcoBus3DViewer';

module.exports = AramcoBus3DViewer;
