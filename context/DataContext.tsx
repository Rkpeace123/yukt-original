
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Vessel, Port, Plant, DataContextType, GlobalSettings } from '../types';
import { SEED_VESSELS, SEED_PORTS, SEED_PLANTS } from '../constants';

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [vessels, setVessels] = useState<Vessel[]>(SEED_VESSELS);
  const [ports, setPorts] = useState<Port[]>(SEED_PORTS);
  const [plants, setPlants] = useState<Plant[]>(SEED_PLANTS);
  const [settings, setSettings] = useState<GlobalSettings>({
    baseDemurrageRate: 1500,
    currency: 'USD',
    optimizationGoal: 'Cost'
  });

  const updateData = (data: { vessels?: Vessel[]; ports?: Port[]; plants?: Plant[]; settings?: GlobalSettings }) => {
    if (data.vessels) setVessels(data.vessels);
    if (data.ports) setPorts(data.ports);
    if (data.plants) setPlants(data.plants);
    if (data.settings) setSettings(data.settings);
  };

  const resetToSeed = () => {
    setVessels(SEED_VESSELS);
    setPorts(SEED_PORTS);
    setPlants(SEED_PLANTS);
    setSettings({ baseDemurrageRate: 1500, currency: 'USD', optimizationGoal: 'Cost' });
  };

  return (
    <DataContext.Provider value={{ vessels, ports, plants, settings, updateData, resetToSeed }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
