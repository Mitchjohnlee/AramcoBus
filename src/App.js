const React = require('react');
const AramcoBus3DViewer = require('./AramcoBus3DViewer');
const ComponentInfoPanel = require('./ComponentInfoPanel');
const componentDetails = require('./componentDetails');

const App = () => {
  const [selectedComponent, setSelectedComponent] = React.useState(null);

  const handleComponentSelect = (component) => {
    setSelectedComponent(component);
  };

  const handleClearSelection = () => {
    setSelectedComponent(null);
  };

  return React.createElement(
    'div',
    { className: 'app-container' },
    React.createElement(
      'div',
      { className: 'app-header' },
      React.createElement('h1', null, 'AramcoBus 3D Interactive Preview'),
      React.createElement('p', null, 'Click on any component to view detailed information')
    ),

    React.createElement(
      'div',
      { className: 'app-content' },
      React.createElement(
        'div',
        { className: 'viewer-container' },
        React.createElement(AramcoBus3DViewer, {
          onComponentSelect: handleComponentSelect
        })
      ),

      React.createElement(
        'div',
        { className: 'info-container' },
        React.createElement(
          'div',
          { className: 'panel-controls' },
          React.createElement('button', { onClick: handleClearSelection, className: 'clear-btn' }, 'Clear Selection'),
          selectedComponent &&
            React.createElement(
              'span',
              { className: 'component-type-badge' },
              selectedComponent.type
            )
        ),

        React.createElement(ComponentInfoPanel, {
          component: selectedComponent,
          fuelLogs: componentDetails.fuelIntakeLogs
        })
      )
    ),

    React.createElement(
      'div',
      { className: 'app-footer' },
      React.createElement(
        'div',
        { className: 'component-stats' },
        React.createElement(
          'div',
          { className: 'stat-box' },
          React.createElement('span', { className: 'stat-label' }, 'Total Doors:'),
          React.createElement('span', { className: 'stat-value' }, componentDetails.doors.length)
        ),
        React.createElement(
          'div',
          { className: 'stat-box' },
          React.createElement('span', { className: 'stat-label' }, 'Total Tires:'),
          React.createElement('span', { className: 'stat-value' }, componentDetails.tires.length)
        ),
        React.createElement(
          'div',
          { className: 'stat-box' },
          React.createElement('span', { className: 'stat-label' }, 'Total Windows:'),
          React.createElement('span', { className: 'stat-value' }, componentDetails.windows.length)
        ),
        React.createElement(
          'div',
          { className: 'stat-box' },
          React.createElement('span', { className: 'stat-label' }, 'Total Sensors:'),
          React.createElement('span', { className: 'stat-value' }, componentDetails.sensors.length)
        )
      )
    )
  );
};

module.exports = App;
