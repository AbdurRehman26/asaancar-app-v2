import { AppRegistry } from 'react-native';
import App from './App';

// Register the app component
AppRegistry.registerComponent('AsaanCar', () => App);

// Run the application
AppRegistry.runApplication('AsaanCar', {
  initialProps: {},
  rootTag: document.getElementById('root'),
});