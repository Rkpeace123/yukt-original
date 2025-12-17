
export type Role = 'planner' | 'viewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
}

export interface Vessel {
  id: string;
  name: string;
  commodity: string;
  eta: string; // ISO date string
  quantityTons: number;
  originPort: string;
  status: 'Incoming' | 'At Anchorage' | 'Berthing' | 'Discharging';
}

export interface Port {
  id: string;
  name: string;
  maxDailyDischarge: number;
  currentStock: number;
  maxStock: number;
  congestionLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  lat: number;
  lng: number;
}

export interface Plant {
  id: string;
  name: string;
  dailyConsumption: number;
  currentStock: number;
  minSafetyStock: number;
  region: string;
  priority: 'Critical' | 'High' | 'Normal'; // Added for logic
  lat: number;
  lng: number;
}

export interface PortPlantCost {
  portId: string;
  plantId: string;
  railCostPerTon: number;
  handlingCostPerTon: number;
}

export interface Prediction {
  vesselId: string;
  portId: string;
  predictedDelayHours: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  confidence: number;
  reasoning?: string;
}

export interface OptimizationRun {
  id: string;
  timestamp: string;
  scenarioName: string;
  baselineCost: number;
  optimizedCost: number;
  baselineDemurrage: number;
  optimizedDemurrage: number;
  assignments: Assignment[];
  explanation: string;
}

export interface Assignment {
  vesselId: string;
  portId: string;
  plantId: string;
  quantity: number;
  cost: number;
  delayPenalty: number;
}

export interface Scenario {
  id: string;
  name: string;
  railCostMultiplier: number;
  handlingCostMultiplier: number;
  portCongestionFactor: number;
  demandMultiplier: number;
}

export interface GlobalSettings {
  baseDemurrageRate: number;
  currency: 'USD' | 'INR';
  optimizationGoal: 'Cost' | 'Speed';
}

export interface DataContextType {
  vessels: Vessel[];
  ports: Port[];
  plants: Plant[];
  settings: GlobalSettings;
  updateData: (data: { vessels?: Vessel[]; ports?: Port[]; plants?: Plant[]; settings?: GlobalSettings }) => void;
  resetToSeed: () => void;
}
