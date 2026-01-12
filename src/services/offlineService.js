// Offline service for storing data locally and syncing when online

class OfflineService {
  constructor() {
    this.isOnline = navigator.onLine;
    this.syncQueue = [];
    
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.syncPendingData();
    });
    
    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  // Store data locally when offline
  storeLocally(key, data) {
    try {
      const stored = JSON.parse(localStorage.getItem('offline_data') || '{}');
      stored[key] = {
        data,
        timestamp: new Date().toISOString(),
        synced: false,
      };
      localStorage.setItem('offline_data', JSON.stringify(stored));
      return true;
    } catch (error) {
      console.error('Error storing data locally:', error);
      return false;
    }
  }

  // Get locally stored data
  getLocalData(key) {
    try {
      const stored = JSON.parse(localStorage.getItem('offline_data') || '{}');
      return stored[key]?.data || null;
    } catch (error) {
      console.error('Error getting local data:', error);
      return null;
    }
  }

  // Add to sync queue
  addToSyncQueue(action, data) {
    const queueItem = {
      id: Date.now(),
      action,
      data,
      timestamp: new Date().toISOString(),
    };
    
    this.syncQueue.push(queueItem);
    localStorage.setItem('sync_queue', JSON.stringify(this.syncQueue));
    
    if (this.isOnline) {
      this.syncPendingData();
    }
  }

  // Sync pending data when online
  async syncPendingData() {
    if (!this.isOnline) return;
    
    const queue = JSON.parse(localStorage.getItem('sync_queue') || '[]');
    if (queue.length === 0) return;

    console.log(`Syncing ${queue.length} pending items...`);
    
    // In production, this would sync with the backend API
    // For now, we'll just mark them as synced
    queue.forEach(item => {
      item.synced = true;
    });
    
    localStorage.setItem('sync_queue', JSON.stringify([]));
    console.log('Sync completed');
  }

  // Check if there's pending data to sync
  hasPendingSync() {
    const queue = JSON.parse(localStorage.getItem('sync_queue') || '[]');
    return queue.filter(item => !item.synced).length > 0;
  }

  // Get pending sync count
  getPendingSyncCount() {
    const queue = JSON.parse(localStorage.getItem('sync_queue') || '[]');
    return queue.filter(item => !item.synced).length;
  }
}

export default new OfflineService();

