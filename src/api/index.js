import { routes } from '../mock/routes';
import { stages } from '../mock/stages';
import { startSimulator } from '../mock/simulator';

export const getRoutes = () => routes;
export const getStages = () => stages;

// Returns an unsubscribe function
export const subscribeToVehicles = (callback) => startSimulator(callback);