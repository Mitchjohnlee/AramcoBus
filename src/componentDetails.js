module.exports = {
  doors: [
    {
      id: 'door_front_left',
      name: 'Front Left Door',
      type: 'Door',
      durability: 92,
      lifespan: '8 years',
      replacementDate: '2032-06-15',
      maintenanceHistory: [
        { date: '2024-01-10', type: 'Lubrication', status: 'Completed' },
        { date: '2023-08-22', type: 'Hinge Check', status: 'Completed' },
        { date: '2023-03-15', type: 'Seal Replacement', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-10',
      status: 'Operational'
    },
    {
      id: 'door_front_right',
      name: 'Front Right Door',
      type: 'Door',
      durability: 89,
      lifespan: '8 years',
      replacementDate: '2032-03-20',
      maintenanceHistory: [
        { date: '2024-01-10', type: 'Lubrication', status: 'Completed' },
        { date: '2023-09-05', type: 'Hinge Check', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-10',
      status: 'Operational'
    },
    {
      id: 'door_middle_left',
      name: 'Middle Left Door',
      type: 'Door',
      durability: 85,
      lifespan: '8 years',
      replacementDate: '2031-11-10',
      maintenanceHistory: [
        { date: '2024-01-15', type: 'Lubrication', status: 'Completed' },
        { date: '2023-10-20', type: 'Hinge Adjustment', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-15',
      status: 'Operational'
    },
    {
      id: 'door_middle_right',
      name: 'Middle Right Door',
      type: 'Door',
      durability: 87,
      lifespan: '8 years',
      replacementDate: '2032-01-05',
      maintenanceHistory: [
        { date: '2024-01-15', type: 'Lubrication', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-15',
      status: 'Operational'
    },
    {
      id: 'door_rear_left',
      name: 'Rear Left Door',
      type: 'Door',
      durability: 81,
      lifespan: '8 years',
      replacementDate: '2031-08-10',
      maintenanceHistory: [
        { date: '2024-01-20', type: 'Lubrication', status: 'Completed' },
        { date: '2023-11-01', type: 'Seal Inspection', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-20',
      status: 'Needs Maintenance'
    },
    {
      id: 'door_rear_right',
      name: 'Rear Right Door',
      type: 'Door',
      durability: 83,
      lifespan: '8 years',
      replacementDate: '2031-09-25',
      maintenanceHistory: [
        { date: '2024-01-20', type: 'Lubrication', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-20',
      status: 'Operational'
    }
  ],

  tires: [
    {
      id: 'tire_front_left',
      name: 'Front Left Tire',
      type: 'Tire',
      durability: 72,
      lifespan: '4 years',
      replacementDate: '2028-06-10',
      treadDepth: '4.5mm',
      pressure: '85 PSI',
      maintenanceHistory: [
        { date: '2024-01-25', type: 'Rotation', status: 'Completed' },
        { date: '2023-10-10', type: 'Balance Check', status: 'Completed' },
        { date: '2023-06-15', type: 'Alignment', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-25',
      status: 'Operational',
      brand: 'Michelin',
      model: 'Agilis'
    },
    {
      id: 'tire_front_right',
      name: 'Front Right Tire',
      type: 'Tire',
      durability: 70,
      lifespan: '4 years',
      replacementDate: '2028-05-15',
      treadDepth: '4.2mm',
      pressure: '85 PSI',
      maintenanceHistory: [
        { date: '2024-01-25', type: 'Rotation', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-25',
      status: 'Needs Maintenance',
      brand: 'Michelin',
      model: 'Agilis'
    },
    {
      id: 'tire_rear_left_1',
      name: 'Rear Left Tire (Inner)',
      type: 'Tire',
      durability: 68,
      lifespan: '4 years',
      replacementDate: '2028-04-20',
      treadDepth: '3.8mm',
      pressure: '90 PSI',
      maintenanceHistory: [
        { date: '2024-01-25', type: 'Rotation', status: 'Completed' },
        { date: '2023-11-20', type: 'Inspection', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-25',
      status: 'Needs Attention',
      brand: 'Michelin',
      model: 'Agilis'
    },
    {
      id: 'tire_rear_left_2',
      name: 'Rear Left Tire (Outer)',
      type: 'Tire',
      durability: 71,
      lifespan: '4 years',
      replacementDate: '2028-05-10',
      treadDepth: '4.0mm',
      pressure: '90 PSI',
      maintenanceHistory: [
        { date: '2024-01-25', type: 'Rotation', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-25',
      status: 'Operational',
      brand: 'Michelin',
      model: 'Agilis'
    },
    {
      id: 'tire_rear_right_1',
      name: 'Rear Right Tire (Inner)',
      type: 'Tire',
      durability: 69,
      lifespan: '4 years',
      replacementDate: '2028-04-30',
      treadDepth: '3.9mm',
      pressure: '90 PSI',
      maintenanceHistory: [
        { date: '2024-01-25', type: 'Rotation', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-25',
      status: 'Operational',
      brand: 'Michelin',
      model: 'Agilis'
    },
    {
      id: 'tire_rear_right_2',
      name: 'Rear Right Tire (Outer)',
      type: 'Tire',
      durability: 73,
      lifespan: '4 years',
      replacementDate: '2028-06-20',
      treadDepth: '4.6mm',
      pressure: '90 PSI',
      maintenanceHistory: [
        { date: '2024-01-25', type: 'Rotation', status: 'Completed' },
        { date: '2023-12-05', type: 'Balance Check', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-25',
      status: 'Operational',
      brand: 'Michelin',
      model: 'Agilis'
    }
  ],

  windows: [
    {
      id: 'window_front',
      name: 'Front Windshield',
      type: 'Window',
      durability: 95,
      lifespan: '10 years',
      replacementDate: '2034-06-15',
      lastReplacement: '2024-06-15',
      maintenanceHistory: [
        { date: '2024-01-30', type: 'Cleaning', status: 'Completed' },
        { date: '2023-12-10', type: 'Inspection', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-30',
      status: 'Operational',
      type_window: 'Laminated Safety Glass'
    },
    {
      id: 'window_driver',
      name: 'Driver Window',
      type: 'Window',
      durability: 92,
      lifespan: '10 years',
      replacementDate: '2032-03-20',
      lastReplacement: '2022-03-20',
      maintenanceHistory: [
        { date: '2024-01-30', type: 'Cleaning', status: 'Completed' },
        { date: '2023-10-15', type: 'Motor Check', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-30',
      status: 'Operational',
      type_window: 'Tempered Glass with Motor'
    },
    {
      id: 'window_passenger',
      name: 'Passenger Window',
      type: 'Window',
      durability: 91,
      lifespan: '10 years',
      replacementDate: '2032-01-10',
      lastReplacement: '2022-01-10',
      maintenanceHistory: [
        { date: '2024-01-30', type: 'Cleaning', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-30',
      status: 'Operational',
      type_window: 'Tempered Glass with Motor'
    },
    {
      id: 'window_middle_left',
      name: 'Middle Left Window',
      type: 'Window',
      durability: 88,
      lifespan: '10 years',
      replacementDate: '2031-11-05',
      lastReplacement: '2021-11-05',
      maintenanceHistory: [
        { date: '2024-02-01', type: 'Cleaning', status: 'Completed' },
        { date: '2023-11-20', type: 'Seal Inspection', status: 'Completed' }
      ],
      lastMaintenance: '2024-02-01',
      status: 'Operational',
      type_window: 'Tempered Glass with Motor'
    },
    {
      id: 'window_middle_right',
      name: 'Middle Right Window',
      type: 'Window',
      durability: 87,
      lifespan: '10 years',
      replacementDate: '2031-10-15',
      lastReplacement: '2021-10-15',
      maintenanceHistory: [
        { date: '2024-02-01', type: 'Cleaning', status: 'Completed' }
      ],
      lastMaintenance: '2024-02-01',
      status: 'Operational',
      type_window: 'Tempered Glass with Motor'
    },
    {
      id: 'window_rear',
      name: 'Rear Window',
      type: 'Window',
      durability: 86,
      lifespan: '10 years',
      replacementDate: '2031-08-20',
      lastReplacement: '2021-08-20',
      maintenanceHistory: [
        { date: '2024-02-05', type: 'Cleaning', status: 'Completed' },
        { date: '2023-12-01', type: 'Inspection', status: 'Completed' }
      ],
      lastMaintenance: '2024-02-05',
      status: 'Needs Maintenance',
      type_window: 'Tempered Glass'
    }
  ],

  sensors: [
    {
      id: 'sensor_gps',
      name: 'GPS Tracking Sensor',
      type: 'Sensor',
      durability: 98,
      lifespan: '5 years',
      replacementDate: '2029-06-15',
      accuracy: '±2.5 meters',
      updateFrequency: '1 Hz',
      maintenanceHistory: [
        { date: '2024-01-28', type: 'Calibration', status: 'Completed' },
        { date: '2023-09-10', type: 'Signal Test', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-28',
      status: 'Operational'
    },
    {
      id: 'sensor_temperature',
      name: 'Interior Temperature Sensor',
      type: 'Sensor',
      durability: 96,
      lifespan: '5 years',
      replacementDate: '2029-04-10',
      range: '-10°C to 60°C',
      accuracy: '±0.5°C',
      maintenanceHistory: [
        { date: '2024-02-02', type: 'Calibration', status: 'Completed' }
      ],
      lastMaintenance: '2024-02-02',
      status: 'Operational'
    },
    {
      id: 'sensor_door_open',
      name: 'Door Open Sensor (Front Left)',
      type: 'Sensor',
      durability: 94,
      lifespan: '5 years',
      replacementDate: '2029-02-15',
      maintenanceHistory: [
        { date: '2024-01-20', type: 'Function Test', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-20',
      status: 'Operational'
    },
    {
      id: 'sensor_fuel_level',
      name: 'Fuel Level Sensor',
      type: 'Sensor',
      durability: 91,
      lifespan: '5 years',
      replacementDate: '2028-11-20',
      accuracy: '±2% of tank capacity',
      tankCapacity: '250 liters',
      maintenanceHistory: [
        { date: '2024-02-08', type: 'Calibration', status: 'Completed' },
        { date: '2023-12-15', type: 'Cleaning', status: 'Completed' }
      ],
      lastMaintenance: '2024-02-08',
      status: 'Operational'
    },
    {
      id: 'sensor_rpm',
      name: 'Engine RPM Sensor',
      type: 'Sensor',
      durability: 97,
      lifespan: '5 years',
      replacementDate: '2029-03-25',
      maintenanceHistory: [
        { date: '2024-01-15', type: 'Calibration', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-15',
      status: 'Operational'
    },
    {
      id: 'sensor_odometer',
      name: 'Odometer / Distance Sensor',
      type: 'Sensor',
      durability: 99,
      lifespan: '10 years',
      replacementDate: '2034-06-15',
      currentMileage: '125450 km',
      maintenanceHistory: [
        { date: '2024-01-10', type: 'Verification', status: 'Completed' }
      ],
      lastMaintenance: '2024-01-10',
      status: 'Operational'
    }
  ],

  fuelIntakeLogs: [
    { date: '2024-02-08', amount: 45, price: 67.50, location: 'Main Depot', mileage: 125450 },
    { date: '2024-02-01', amount: 50, price: 75.00, location: 'Aramco Station A', mileage: 125200 },
    { date: '2024-01-25', amount: 48, price: 72.00, location: 'Main Depot', mileage: 124950 },
    { date: '2024-01-18', amount: 52, price: 78.00, location: 'Aramco Station B', mileage: 124650 },
    { date: '2024-01-10', amount: 46, price: 69.00, location: 'Main Depot', mileage: 124350 },
    { date: '2024-01-03', amount: 50, price: 75.00, location: 'Aramco Station A', mileage: 124100 },
    { date: '2023-12-27', amount: 49, price: 73.50, location: 'Main Depot', mileage: 123800 },
    { date: '2023-12-20', amount: 51, price: 76.50, location: 'Aramco Station C', mileage: 123550 }
  ]
};
