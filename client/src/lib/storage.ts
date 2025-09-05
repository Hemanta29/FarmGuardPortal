// Local Storage utility functions for offline functionality

export interface StorageData {
  farms: any[];
  animals: any[];
  treatments: any[];
  drugs: any[];
  users: any[];
  analytics: any;
  alerts: any[];
  settings: any;
}

const STORAGE_KEY = 'farmguard_data';
const OFFLINE_CHANGES_KEY = 'farmguard_offline_changes';

export class LocalStorageManager {
  static saveData(key: keyof StorageData, data: any): void {
    try {
      const existingData = this.getAllData();
      existingData[key] = data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existingData));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  }

  static loadData(key: keyof StorageData): any {
    try {
      const data = this.getAllData();
      return data[key] || null;
    } catch (error) {
      console.error('Failed to load data from localStorage:', error);
      return null;
    }
  }

  static getAllData(): StorageData {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : {
        farms: [],
        animals: [],
        treatments: [],
        drugs: [],
        users: [],
        analytics: {},
        alerts: [],
        settings: {}
      };
    } catch (error) {
      console.error('Failed to load all data from localStorage:', error);
      return {
        farms: [],
        animals: [],
        treatments: [],
        drugs: [],
        users: [],
        analytics: {},
        alerts: [],
        settings: {}
      };
    }
  }

  static clearData(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(OFFLINE_CHANGES_KEY);
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
    }
  }

  static saveOfflineChange(change: any): void {
    try {
      const changes = this.getOfflineChanges();
      changes.push({
        ...change,
        timestamp: new Date().toISOString(),
        id: Date.now().toString()
      });
      localStorage.setItem(OFFLINE_CHANGES_KEY, JSON.stringify(changes));
    } catch (error) {
      console.error('Failed to save offline change:', error);
    }
  }

  static getOfflineChanges(): any[] {
    try {
      const changes = localStorage.getItem(OFFLINE_CHANGES_KEY);
      return changes ? JSON.parse(changes) : [];
    } catch (error) {
      console.error('Failed to load offline changes:', error);
      return [];
    }
  }

  static clearOfflineChanges(): void {
    try {
      localStorage.removeItem(OFFLINE_CHANGES_KEY);
    } catch (error) {
      console.error('Failed to clear offline changes:', error);
    }
  }

  static syncOfflineChanges(): Promise<void> {
    return new Promise((resolve) => {
      // Simulate server sync
      setTimeout(() => {
        const changes = this.getOfflineChanges();
        console.log('Syncing offline changes:', changes);
        this.clearOfflineChanges();
        resolve();
      }, 1000);
    });
  }

  static exportData(): string {
    const data = this.getAllData();
    return JSON.stringify(data, null, 2);
  }

  static importData(jsonData: string): boolean {
    try {
      const data = JSON.parse(jsonData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }

  static getStorageSize(): number {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? new Blob([data]).size : 0;
    } catch (error) {
      console.error('Failed to calculate storage size:', error);
      return 0;
    }
  }

  static isStorageAvailable(): boolean {
    try {
      const test = 'storage_test';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (error) {
      return false;
    }
  }
}

// Initialize storage with mock data if empty
export function initializeStorage(): void {
  if (!LocalStorageManager.isStorageAvailable()) {
    console.warn('localStorage is not available');
    return;
  }

  const existingData = LocalStorageManager.getAllData();
  
  // Initialize with mock data if storage is empty
  if (existingData.farms.length === 0) {
    import('./mockData').then(({ mockFarms, mockAnimals, mockTreatments, mockDrugs, mockUsers, mockAnalytics, mockAlerts }) => {
      LocalStorageManager.saveData('farms', mockFarms);
      LocalStorageManager.saveData('animals', mockAnimals);
      LocalStorageManager.saveData('treatments', mockTreatments);
      LocalStorageManager.saveData('drugs', mockDrugs);
      LocalStorageManager.saveData('users', mockUsers);
      LocalStorageManager.saveData('analytics', mockAnalytics);
      LocalStorageManager.saveData('alerts', mockAlerts);
      console.log('Initialized storage with mock data');
    });
  }
}

// Auto-save functionality
export function autoSave(key: keyof StorageData, data: any): void {
  LocalStorageManager.saveData(key, data);
  
  // Also save as offline change for sync later
  if (!navigator.onLine) {
    LocalStorageManager.saveOfflineChange({
      action: 'update',
      key,
      data
    });
  }
}

// Network status monitoring
export function initializeNetworkMonitoring(): void {
  window.addEventListener('online', () => {
    console.log('Connection restored. Syncing offline changes...');
    LocalStorageManager.syncOfflineChanges();
  });

  window.addEventListener('offline', () => {
    console.log('Working offline. Changes will be synced when connection is restored.');
  });
}
