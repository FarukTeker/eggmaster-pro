import { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import iotSimulator from '../services/iotSimulator';
import { DEVICE_STATES } from '../services/cookingPresets';

const DeviceContext = createContext(null);

const initialState = {
  deviceStatus: {
    state: DEVICE_STATES.DISCONNECTED,
    deviceName: 'EggMaster Pro',
    deviceId: '',
    firmwareVersion: '',
    wifiStrength: 0,
    isConnected: false,
  },
  sensorData: {
    temperature: 22,
    targetTemperature: 0,
    waterLevel: 85,
    eggCount: 0,
  },
  cooking: {
    selectedPreset: null,
    eggCount: 3,
    isActive: false,
    timeRemaining: 0,
    totalTime: 0,
    startedAt: null,
  },
  notifications: [],
};

function deviceReducer(state, action) {
  switch (action.type) {
    case 'SET_DEVICE_STATUS':
      return { ...state, deviceStatus: { ...state.deviceStatus, ...action.payload } };
    case 'SET_SENSOR_DATA':
      return { ...state, sensorData: { ...state.sensorData, ...action.payload } };
    case 'SET_PRESET':
      return { ...state, cooking: { ...state.cooking, selectedPreset: action.payload } };
    case 'SET_EGG_COUNT':
      return { ...state, cooking: { ...state.cooking, eggCount: action.payload } };
    case 'START_COOKING':
      return {
        ...state,
        cooking: {
          ...state.cooking,
          isActive: true,
          timeRemaining: action.payload.duration,
          totalTime: action.payload.duration,
          startedAt: Date.now(),
        },
      };
    case 'TICK':
      return {
        ...state,
        cooking: {
          ...state.cooking,
          timeRemaining: Math.max(0, state.cooking.timeRemaining - 1),
        },
      };
    case 'STOP_COOKING':
      return {
        ...state,
        cooking: {
          ...state.cooking,
          isActive: false,
          timeRemaining: 0,
          totalTime: 0,
          startedAt: null,
        },
      };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications].slice(0, 10),
      };
    case 'CLEAR_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    default:
      return state;
  }
}

export function DeviceProvider({ children }) {
  const [state, dispatch] = useReducer(deviceReducer, initialState);

  const connectDevice = useCallback(async () => {
    try {
      const status = await iotSimulator.connect();
      dispatch({ type: 'SET_DEVICE_STATUS', payload: status });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { id: Date.now(), type: 'success', message: 'Cihaza bağlanıldı!', timestamp: Date.now() },
      });
    } catch {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { id: Date.now(), type: 'error', message: 'Bağlantı hatası!', timestamp: Date.now() },
      });
    }
  }, []);

  const disconnectDevice = useCallback(() => {
    iotSimulator.disconnect();
    dispatch({ type: 'SET_DEVICE_STATUS', payload: iotSimulator.getStatus() });
  }, []);

  const startCooking = useCallback(async (preset) => {
    try {
      await iotSimulator.startCooking(preset.temperature, state.cooking.eggCount);
      dispatch({ type: 'START_COOKING', payload: { duration: preset.duration } });
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { id: Date.now(), type: 'info', message: `${preset.name} pişirme başlatıldı!`, timestamp: Date.now() },
      });
    } catch {
      dispatch({
        type: 'ADD_NOTIFICATION',
        payload: { id: Date.now(), type: 'error', message: 'Pişirme başlatılamadı!', timestamp: Date.now() },
      });
    }
  }, [state.cooking.eggCount]);

  const stopCooking = useCallback(() => {
    // Force immediate UI state change
    dispatch({ type: 'STOP_COOKING' });
    
    // Notify the simulator to stop all background processes
    iotSimulator.stopCooking();
    
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: { 
        id: Date.now(), 
        type: 'info', 
        message: 'Pişirme durduruldu.', 
        timestamp: Date.now() 
      },
    });
  }, []);

  // Listen to IoT events
  useEffect(() => {
    const handleStateChange = (status) => {
      dispatch({ type: 'SET_DEVICE_STATUS', payload: status });
    };
    const handleSensorUpdate = (data) => {
      dispatch({ type: 'SET_SENSOR_DATA', payload: data });
    };
    const handleCookingComplete = () => {
      // Use the local stopCooking but check if still active to avoid double notifications
      if (state.cooking.isActive) {
        stopCooking();
      }
    };

    iotSimulator.on('stateChange', handleStateChange);
    iotSimulator.on('sensorUpdate', handleSensorUpdate);
    iotSimulator.on('cookingComplete', handleCookingComplete);

    return () => {
      iotSimulator.off('stateChange', handleStateChange);
      iotSimulator.off('sensorUpdate', handleSensorUpdate);
      iotSimulator.off('cookingComplete', handleCookingComplete);
    };
  }, [stopCooking]);

  // Cooking timer tick
  useEffect(() => {
    if (!state.cooking.isActive) return;

    const timer = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.cooking.isActive]);

  // Auto-stop when time reaches 0
  useEffect(() => {
    if (state.cooking.isActive && state.cooking.timeRemaining <= 0) {
      stopCooking();
    }
  }, [state.cooking.timeRemaining, state.cooking.isActive, stopCooking]);

  const value = {
    ...state,
    connectDevice,
    disconnectDevice,
    startCooking,
    stopCooking,
    setPreset: (preset) => dispatch({ type: 'SET_PRESET', payload: preset }),
    setEggCount: (count) => dispatch({ type: 'SET_EGG_COUNT', payload: count }),
    clearNotification: (id) => dispatch({ type: 'CLEAR_NOTIFICATION', payload: id }),
  };

  return (
    <DeviceContext.Provider value={value}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  const context = useContext(DeviceContext);
  if (!context) {
    throw new Error('useDevice must be used within a DeviceProvider');
  }
  return context;
}

export default DeviceContext;
