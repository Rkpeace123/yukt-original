
import { Port, Plant, Vessel, PortPlantCost, Scenario } from './types';

export const SEED_PORTS: Port[] = [
  { id: 'p1', name: 'Haldia Dock', maxDailyDischarge: 25000, currentStock: 120000, maxStock: 500000, congestionLevel: 'High', lat: 22.0, lng: 88.0 },
  { id: 'p2', name: 'Paradip Port', maxDailyDischarge: 45000, currentStock: 80000, maxStock: 800000, congestionLevel: 'Medium', lat: 20.2, lng: 86.6 },
  { id: 'p3', name: 'Vizag Terminal', maxDailyDischarge: 30000, currentStock: 45000, maxStock: 400000, congestionLevel: 'Low', lat: 17.6, lng: 83.2 },
  { id: 'p4', name: 'Dhamra Port', maxDailyDischarge: 50000, currentStock: 150000, maxStock: 1000000, congestionLevel: 'Medium', lat: 20.8, lng: 86.9 },
];

export const SEED_PLANTS: Plant[] = [
  { id: 'pl1', name: 'Jamshedpur Steel', dailyConsumption: 12000, currentStock: 40000, minSafetyStock: 20000, region: 'Jharkhand', priority: 'High', lat: 22.8, lng: 86.2 },
  { id: 'pl2', name: 'Angul Power', dailyConsumption: 18000, currentStock: 25000, minSafetyStock: 50000, region: 'Odisha', priority: 'Critical', lat: 20.8, lng: 85.1 },
  { id: 'pl3', name: 'Kalinganagar Steel', dailyConsumption: 22000, currentStock: 90000, minSafetyStock: 60000, region: 'Odisha', priority: 'Normal', lat: 20.9, lng: 86.0 },
];

export const SEED_VESSELS: Vessel[] = [
  { id: 'v1', name: 'MV YUKT Pioneer', commodity: 'Coking Coal', eta: '2023-11-15T08:00:00', quantityTons: 75000, originPort: 'Gladstone, AU', status: 'Incoming' },
  { id: 'v2', name: 'MV Ocean Giant', commodity: 'Limestone', eta: '2023-11-16T14:00:00', quantityTons: 55000, originPort: 'Fujairah, UAE', status: 'Incoming' },
  { id: 'v3', name: 'MV Eastern Star', commodity: 'Iron Ore Fines', eta: '2023-11-18T06:00:00', quantityTons: 120000, originPort: 'Port Hedland, AU', status: 'Incoming' },
  { id: 'v4', name: 'MV Black Pearl', commodity: 'Thermal Coal', eta: '2023-11-19T10:00:00', quantityTons: 60000, originPort: 'Richards Bay, SA', status: 'At Anchorage' },
  { id: 'v5', name: 'MV Nordic Blue', commodity: 'Coking Coal', eta: '2023-11-22T08:00:00', quantityTons: 85000, originPort: 'Vancouver, CA', status: 'Incoming' },
];

// Matrix: Rail Cost (INR/Ton) + Handling Cost (INR/Ton) base
// Simple logic: Closer ports are cheaper.
export const SEED_COSTS: PortPlantCost[] = [
  // Haldia
  { portId: 'p1', plantId: 'pl1', railCostPerTon: 850, handlingCostPerTon: 250 }, // Haldia -> Jamshedpur (Close)
  { portId: 'p1', plantId: 'pl2', railCostPerTon: 1200, handlingCostPerTon: 250 },
  { portId: 'p1', plantId: 'pl3', railCostPerTon: 1100, handlingCostPerTon: 250 },
  // Paradip
  { portId: 'p2', plantId: 'pl1', railCostPerTon: 1100, handlingCostPerTon: 220 },
  { portId: 'p2', plantId: 'pl2', railCostPerTon: 600, handlingCostPerTon: 220 }, // Paradip -> Angul (Close)
  { portId: 'p2', plantId: 'pl3', railCostPerTon: 450, handlingCostPerTon: 220 }, // Paradip -> Kalinganagar (Very Close)
  // Vizag
  { portId: 'p3', plantId: 'pl1', railCostPerTon: 1500, handlingCostPerTon: 200 }, // Far
  { portId: 'p3', plantId: 'pl2', railCostPerTon: 1300, handlingCostPerTon: 200 },
  { portId: 'p3', plantId: 'pl3', railCostPerTon: 1350, handlingCostPerTon: 200 },
  // Dhamra
  { portId: 'p4', plantId: 'pl1', railCostPerTon: 1000, handlingCostPerTon: 240 },
  { portId: 'p4', plantId: 'pl2', railCostPerTon: 550, handlingCostPerTon: 240 },
  { portId: 'p4', plantId: 'pl3', railCostPerTon: 400, handlingCostPerTon: 240 }, // Dhamra -> Kalinganagar (Very Close)
];

export const DEFAULT_SCENARIO: Scenario = {
  id: 's1',
  name: 'Baseline (Current Operations)',
  railCostMultiplier: 1.0,
  handlingCostMultiplier: 1.0,
  portCongestionFactor: 1.0,
  demandMultiplier: 1.0,
};

export const DEMURRAGE_RATE_PER_HOUR = 1500; // $1500 per hour delay penalty
