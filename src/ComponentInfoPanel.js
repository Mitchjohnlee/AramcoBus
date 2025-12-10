const React = require('react');

const ComponentInfoPanel = ({ component, fuelLogs }) => {
  if (!component) {
    return React.createElement('div', { className: 'info-panel empty' }, 'Select a component to view details');
  }

  const getDurabilityColor = (durability) => {
    if (durability >= 90) return '#4CAF50';
    if (durability >= 75) return '#8BC34A';
    if (durability >= 60) return '#FFC107';
    if (durability >= 40) return '#FF9800';
    return '#F44336';
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'Operational':
        return '#4CAF50';
      case 'Needs Maintenance':
        return '#FF9800';
      case 'Needs Attention':
        return '#F44336';
      default:
        return '#2196F3';
    }
  };

  return React.createElement(
    'div',
    { className: 'info-panel' },
    React.createElement(
      'div',
      { className: 'info-header' },
      React.createElement('h2', null, component.name),
      React.createElement(
        'span',
        {
          className: 'status-badge',
          style: { backgroundColor: getStatusBadgeColor(component.status) }
        },
        component.status
      )
    ),

    React.createElement(
      'div',
      { className: 'info-section' },
      React.createElement('h3', null, 'General Information'),
      React.createElement(
        'div',
        { className: 'info-row' },
        React.createElement('span', { className: 'label' }, 'Type:'),
        React.createElement('span', { className: 'value' }, component.type)
      ),
      React.createElement(
        'div',
        { className: 'durability-section' },
        React.createElement('span', { className: 'label' }, 'Durability:'),
        React.createElement(
          'div',
          { className: 'durability-bar' },
          React.createElement('div', {
            className: 'durability-fill',
            style: {
              width: `${component.durability}%`,
              backgroundColor: getDurabilityColor(component.durability)
            }
          }),
          React.createElement('span', { className: 'durability-text' }, `${component.durability}%`)
        )
      )
    ),

    React.createElement(
      'div',
      { className: 'info-section' },
      React.createElement('h3', null, 'Lifecycle Information'),
      React.createElement(
        'div',
        { className: 'info-row' },
        React.createElement('span', { className: 'label' }, 'Lifespan:'),
        React.createElement('span', { className: 'value' }, component.lifespan)
      ),
      React.createElement(
        'div',
        { className: 'info-row' },
        React.createElement('span', { className: 'label' }, 'Replacement Date:'),
        React.createElement('span', { className: 'value' }, component.replacementDate)
      ),
      component.lastReplacement &&
        React.createElement(
          'div',
          { className: 'info-row' },
          React.createElement('span', { className: 'label' }, 'Last Replaced:'),
          React.createElement('span', { className: 'value' }, component.lastReplacement)
        )
    ),

    React.createElement(
      'div',
      { className: 'info-section' },
      React.createElement('h3', null, 'Maintenance'),
      React.createElement(
        'div',
        { className: 'info-row' },
        React.createElement('span', { className: 'label' }, 'Last Maintenance:'),
        React.createElement('span', { className: 'value' }, component.lastMaintenance)
      ),
      React.createElement(
        'div',
        { className: 'maintenance-history' },
        React.createElement('h4', null, 'History:'),
        component.maintenanceHistory.map((record, idx) =>
          React.createElement(
            'div',
            { key: idx, className: 'maintenance-record' },
            React.createElement('span', { className: 'date' }, record.date),
            React.createElement('span', { className: 'type' }, record.type),
            React.createElement('span', { className: 'status-small', style: { color: '#4CAF50' } }, record.status)
          )
        )
      )
    ),

    // Component-specific details
    component.type === 'Tire' &&
      React.createElement(
        'div',
        { className: 'info-section' },
        React.createElement('h3', null, 'Tire Specifications'),
        React.createElement(
          'div',
          { className: 'info-row' },
          React.createElement('span', { className: 'label' }, 'Brand:'),
          React.createElement('span', { className: 'value' }, component.brand)
        ),
        React.createElement(
          'div',
          { className: 'info-row' },
          React.createElement('span', { className: 'label' }, 'Model:'),
          React.createElement('span', { className: 'value' }, component.model)
        ),
        React.createElement(
          'div',
          { className: 'info-row' },
          React.createElement('span', { className: 'label' }, 'Tread Depth:'),
          React.createElement('span', { className: 'value' }, component.treadDepth)
        ),
        React.createElement(
          'div',
          { className: 'info-row' },
          React.createElement('span', { className: 'label' }, 'Pressure:'),
          React.createElement('span', { className: 'value' }, component.pressure)
        )
      ),

    component.type === 'Sensor' &&
      React.createElement(
        'div',
        { className: 'info-section' },
        React.createElement('h3', null, 'Sensor Specifications'),
        component.accuracy &&
          React.createElement(
            'div',
            { className: 'info-row' },
            React.createElement('span', { className: 'label' }, 'Accuracy:'),
            React.createElement('span', { className: 'value' }, component.accuracy)
          ),
        component.range &&
          React.createElement(
            'div',
            { className: 'info-row' },
            React.createElement('span', { className: 'label' }, 'Range:'),
            React.createElement('span', { className: 'value' }, component.range)
          ),
        component.updateFrequency &&
          React.createElement(
            'div',
            { className: 'info-row' },
            React.createElement('span', { className: 'label' }, 'Update Frequency:'),
            React.createElement('span', { className: 'value' }, component.updateFrequency)
          ),
        component.tankCapacity &&
          React.createElement(
            'div',
            { className: 'info-row' },
            React.createElement('span', { className: 'label' }, 'Tank Capacity:'),
            React.createElement('span', { className: 'value' }, component.tankCapacity)
          ),
        component.currentMileage &&
          React.createElement(
            'div',
            { className: 'info-row' },
            React.createElement('span', { className: 'label' }, 'Current Mileage:'),
            React.createElement('span', { className: 'value' }, component.currentMileage)
          )
      ),

    component.type === 'Window' &&
      React.createElement(
        'div',
        { className: 'info-section' },
        React.createElement('h3', null, 'Window Specifications'),
        React.createElement(
          'div',
          { className: 'info-row' },
          React.createElement('span', { className: 'label' }, 'Type:'),
          React.createElement('span', { className: 'value' }, component.type_window)
        )
      ),

    // Fuel logs (if available)
    fuelLogs &&
      fuelLogs.length > 0 &&
      React.createElement(
        'div',
        { className: 'info-section fuel-logs' },
        React.createElement('h3', null, 'Recent Fuel Intake Logs'),
        React.createElement(
          'div',
          { className: 'fuel-logs-container' },
          fuelLogs.slice(0, 5).map((log, idx) =>
            React.createElement(
              'div',
              { key: idx, className: 'fuel-log-entry' },
              React.createElement('span', { className: 'date' }, log.date),
              React.createElement('span', { className: 'amount' }, `${log.amount}L`),
              React.createElement('span', { className: 'price' }, `$${log.price.toFixed(2)}`),
              React.createElement('span', { className: 'location' }, log.location)
            )
          )
        )
      )
  );
};

module.exports = ComponentInfoPanel;
