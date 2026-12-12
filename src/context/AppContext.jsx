import { useState } from 'react';
import { AppContext } from './appContext';

export function AppProvider({ children }) {
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const [selectedStage, setSelectedStage] = useState(null);
  const [isSharing, setIsSharing] = useState(false);
  const [sharingRouteId, setSharingRouteId] = useState(null);

  const value = {
    selectedRouteId,
    setSelectedRouteId,
    selectedStage,
    setSelectedStage,
    isSharing,
    setIsSharing,
    sharingRouteId,
    setSharingRouteId,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
