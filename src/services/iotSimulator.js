/* IoT Device Simulator — Mock WiFi smart egg cooker */

import { DEVICE_STATES } from './cookingPresets';

class IoTSimulator {
  constructor() {
    this.state = DEVICE_STATES.DISCONNECTED;
    this.temperature = 22; // room temp
    this.targetTemperature = 0;
    this.waterLevel = 85; // percentage
    this.eggCount = 0;
    this.wifiStrength = 0; // 0-100
    this.firmwareVersion = '2.1.4';
    this.deviceName = 'EggMaster Pro';
    this.deviceId = 'EM-PRO-2026-X1';
    this.listeners = new Map();
    this._intervals = [];
  }

  // Event system
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const arr = this.listeners.get(event).filter(cb => cb !== callback);
      this.listeners.set(event, arr);
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(cb => cb(data));
    }
  }

  // Connect to device (simulated WiFi connection)
  async connect() {
    this.state = DEVICE_STATES.CONNECTING;
    this.emit('stateChange', this.getStatus());

    // Simulate connection delay
    return new Promise((resolve) => {
      setTimeout(() => {
        this.state = DEVICE_STATES.CONNECTED;
        this.wifiStrength = 75 + Math.floor(Math.random() * 25);
        this.emit('stateChange', this.getStatus());
        this._startHeartbeat();
        resolve(this.getStatus());
      }, 1500);
    });
  }

  disconnect() {
    this._clearIntervals();
    this.state = DEVICE_STATES.DISCONNECTED;
    this.wifiStrength = 0;
    this.temperature = 22;
    this.emit('stateChange', this.getStatus());
  }

  // Start cooking
  async startCooking(targetTemp, eggCount) {
    if (this.state !== DEVICE_STATES.CONNECTED && this.state !== DEVICE_STATES.IDLE) {
      throw new Error('Device not ready');
    }

    this.targetTemperature = targetTemp;
    this.eggCount = eggCount;
    this.state = DEVICE_STATES.PREHEATING;
    this.emit('stateChange', this.getStatus());

    // Simulate preheating
    const preheatInterval = setInterval(() => {
      if (this.temperature < this.targetTemperature) {
        this.temperature = Math.min(
          this.temperature + 3 + Math.random() * 2,
          this.targetTemperature
        );
        this.waterLevel = Math.max(this.waterLevel - 0.1, 10);
        this.emit('sensorUpdate', this.getSensorData());

        if (this.temperature >= this.targetTemperature - 2) {
          clearInterval(preheatInterval);
          this.state = DEVICE_STATES.COOKING;
          this.emit('stateChange', this.getStatus());
        }
      }
    }, 500);
    this._intervals.push(preheatInterval);

    // Simulate temperature fluctuation during cooking
    const tempFluctuationInterval = setInterval(() => {
      if (this.state === DEVICE_STATES.COOKING) {
        this.temperature = this.targetTemperature + (Math.random() - 0.5) * 3;
        this.waterLevel = Math.max(this.waterLevel - 0.05, 10);
        this.emit('sensorUpdate', this.getSensorData());
      }
    }, 1000);
    this._intervals.push(tempFluctuationInterval);
  }

  // Stop cooking
  stopCooking() {
    this._clearIntervals();
    
    // Transition to DONE state immediately
    this.state = DEVICE_STATES.DONE;
    this.emit('stateChange', this.getStatus());
    this.emit('cookingComplete', {
      eggCount: this.eggCount,
      finalTemp: this.temperature,
    });

    // Cool down over time, then return to IDLE/CONNECTED
    const coolDown = setInterval(() => {
      if (this.temperature > 25) {
        this.temperature -= 4; // Faster cooldown for simulation
        this.emit('sensorUpdate', this.getSensorData());
      } else {
        clearInterval(coolDown);
        this.state = DEVICE_STATES.CONNECTED;
        this.temperature = 22;
        this.emit('stateChange', this.getStatus());
      }
    }, 1000);
    this._intervals.push(coolDown);
  }

  // Get current status
  getStatus() {
    return {
      state: this.state,
      deviceName: this.deviceName,
      deviceId: this.deviceId,
      firmwareVersion: this.firmwareVersion,
      wifiStrength: this.wifiStrength,
      isConnected: this.state !== DEVICE_STATES.DISCONNECTED,
    };
  }

  // Get sensor data
  getSensorData() {
    return {
      temperature: Math.round(this.temperature * 10) / 10,
      targetTemperature: this.targetTemperature,
      waterLevel: Math.round(this.waterLevel),
      eggCount: this.eggCount,
    };
  }

  _startHeartbeat() {
    const heartbeat = setInterval(() => {
      if (this.state === DEVICE_STATES.DISCONNECTED) {
        clearInterval(heartbeat);
        return;
      }
      this.wifiStrength = Math.max(60, Math.min(100, this.wifiStrength + (Math.random() - 0.5) * 10));
      this.emit('heartbeat', { wifiStrength: Math.round(this.wifiStrength) });
    }, 3000);
    this._intervals.push(heartbeat);
  }

  _clearIntervals() {
    this._intervals.forEach(id => clearInterval(id));
    this._intervals = [];
  }

  destroy() {
    this._clearIntervals();
    this.listeners.clear();
  }
}

// Singleton
const iotSimulator = new IoTSimulator();
export default iotSimulator;
