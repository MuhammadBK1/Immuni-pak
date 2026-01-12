// API service layer for backend integration
// In production, replace with actual API endpoints

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Vaccination endpoints
  async getVaccinations(patientId) {
    // In production: return this.request(`/vaccinations/${patientId}`);
    // For now, return mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            name: 'BCG (Bacillus Calmette-Guérin)',
            description: 'Protection against tuberculosis',
            dateGiven: '2024-01-14',
            dose: '1 of 1',
            nextDueDate: null,
            status: 'Completed',
          },
          {
            id: 2,
            name: 'Hepatitis B',
            description: 'Birth dose administered',
            dateGiven: '2024-01-14',
            dose: '1 of 3',
            nextDueDate: '2024-02-14',
            status: 'Completed',
          },
          {
            id: 3,
            name: 'OPV (Oral Polio Vaccine)',
            description: 'Polio protection dose 1',
            dateGiven: '2024-02-15',
            dose: '1 of 4',
            nextDueDate: '2024-03-15',
            status: 'Completed',
          },
          {
            id: 4,
            name: 'DPT',
            description: 'Diphtheria, Pertussis, Tetanus',
            dateGiven: '2024-02-15',
            dose: '1 of 3',
            nextDueDate: '2024-03-15',
            status: 'Completed',
          },
          {
            id: 5,
            name: 'Measles',
            description: 'Measles protection',
            dateGiven: '2024-03-20',
            dose: '1 of 2',
            nextDueDate: '2024-09-20',
            status: 'Completed',
          },
          {
            id: 6,
            name: 'OPV (Oral Polio Vaccine)',
            description: 'Polio protection dose 2',
            dateGiven: null,
            dose: '2 of 4',
            nextDueDate: '2024-04-15',
            status: 'Upcoming',
          },
          {
            id: 7,
            name: 'DPT',
            description: 'Diphtheria, Pertussis, Tetanus',
            dateGiven: null,
            dose: '2 of 3',
            nextDueDate: '2024-04-15',
            status: 'Upcoming',
          },
        ]);
      }, 500);
    });
  }

  async recordVaccination(patientId, vaccinationData) {
    // In production: return this.request(`/vaccinations/${patientId}`, { method: 'POST', body: JSON.stringify(vaccinationData) });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, id: Date.now() });
      }, 500);
    });
  }

  // Vaccination centers endpoints
  async getVaccinationCenters(location) {
    // In production: return this.request(`/centers?lat=${location.lat}&lng=${location.lng}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        // Generate centers near the user's location (within ~10km radius)
        // Add small random offsets to simulate nearby centers
        const generateNearbyCenter = (baseLat, baseLng, offset, name, address, phone) => {
          // Random offset between -0.1 and 0.1 degrees (approximately 0-11km)
          const latOffset = (Math.random() - 0.5) * offset;
          const lngOffset = (Math.random() - 0.5) * offset;
          return {
            name,
            address,
            phone,
            lat: baseLat + latOffset,
            lng: baseLng + lngOffset,
          };
        };

        const centers = [
          {
            id: 1,
            ...generateNearbyCenter(
              location.lat,
              location.lng,
              0.1,
              'City Health Center',
              'Main Street Area',
              '+92 21 1234 5678'
            ),
          },
          {
            id: 2,
            ...generateNearbyCenter(
              location.lat,
              location.lng,
              0.08,
              'Community Health Clinic',
              'Local Community Center',
              '+92 21 2345 6789'
            ),
          },
          {
            id: 3,
            ...generateNearbyCenter(
              location.lat,
              location.lng,
              0.12,
              'Public Health Center',
              'Government Health Facility',
              '+92 21 3456 7890'
            ),
          },
          {
            id: 4,
            ...generateNearbyCenter(
              location.lat,
              location.lng,
              0.15,
              'District Vaccination Center',
              'District Health Office',
              '+92 21 4567 8901'
            ),
          },
          {
            id: 5,
            ...generateNearbyCenter(
              location.lat,
              location.lng,
              0.09,
              'Primary Care Clinic',
              'Local Medical Center',
              '+92 21 5678 9012'
            ),
          },
        ];

        resolve(centers);
      }, 500);
    });
  }

  // Patient endpoints
  async getPatientInfo(patientId) {
    // In production: return this.request(`/patients/${patientId}`);
    // Check localStorage for saved patient info
    const savedInfo = localStorage.getItem('patientInfo');
    if (savedInfo) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(JSON.parse(savedInfo));
        }, 300);
      });
    }
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(null);
      }, 300);
    });
  }

  async savePatientInfo(patientData) {
    // In production: return this.request('/patients', { method: 'POST', body: JSON.stringify(patientData) });
    return new Promise((resolve) => {
      setTimeout(() => {
        // Save to localStorage for demo purposes
        const dataToSave = {
          ...patientData,
          id: patientData.id || Date.now(),
          savedAt: new Date().toISOString(),
        };
        localStorage.setItem('patientInfo', JSON.stringify(dataToSave));
        resolve({ success: true, data: dataToSave });
      }, 500);
    });
  }

  async updatePatientInfo(patientId, patientData) {
    // In production: return this.request(`/patients/${patientId}`, { method: 'PUT', body: JSON.stringify(patientData) });
    return new Promise((resolve) => {
      setTimeout(() => {
        const dataToSave = {
          ...patientData,
          id: patientId,
          updatedAt: new Date().toISOString(),
        };
        localStorage.setItem('patientInfo', JSON.stringify(dataToSave));
        resolve({ success: true, data: dataToSave });
      }, 500);
    });
  }

  // Authentication endpoints
  async login(role, credentials) {
    // In production: return this.request('/auth/login', { method: 'POST', body: JSON.stringify({ role, ...credentials }) });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          token: 'mock-token',
          user: { id: 1, name: 'User', role },
        });
      }, 500);
    });
  }

  // Worker-specific endpoints
  async getAllPatients(searchQuery = '') {
    // In production: return this.request(`/patients?search=${searchQuery}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockPatients = [
          {
            id: 1,
            name: 'Ahmed Ali',
            dateOfBirth: '2023-01-15',
            gender: 'Male',
            parentName: 'Ali Khan',
            contact: '+92 300 1234567',
            address: 'Gulshan-e-Iqbal, Karachi',
            lastVaccination: '2024-03-20',
            vaccinationStatus: 'On Track',
            totalVaccinations: 5,
          },
          {
            id: 2,
            name: 'Fatima Hassan',
            dateOfBirth: '2023-06-20',
            gender: 'Female',
            parentName: 'Hassan Ahmed',
            contact: '+92 300 2345678',
            address: 'Bahria Town, Karachi',
            lastVaccination: '2024-02-15',
            vaccinationStatus: 'On Track',
            totalVaccinations: 3,
          },
          {
            id: 3,
            name: 'Zain Malik',
            dateOfBirth: '2024-01-10',
            gender: 'Male',
            parentName: 'Malik Shah',
            contact: '+92 300 3456789',
            address: 'Clifton, Karachi',
            lastVaccination: '2024-01-14',
            vaccinationStatus: 'Due Soon',
            totalVaccinations: 2,
          },
          {
            id: 4,
            name: 'Ayesha Khan',
            dateOfBirth: '2023-03-25',
            gender: 'Female',
            parentName: 'Khan Saeed',
            contact: '+92 300 4567890',
            address: 'Defence, Karachi',
            lastVaccination: '2024-03-10',
            vaccinationStatus: 'On Track',
            totalVaccinations: 6,
          },
          {
            id: 5,
            name: 'Omar Sheikh',
            dateOfBirth: '2024-02-05',
            gender: 'Male',
            parentName: 'Sheikh Tariq',
            contact: '+92 300 5678901',
            address: 'PECHS, Karachi',
            lastVaccination: '2024-02-20',
            vaccinationStatus: 'On Track',
            totalVaccinations: 2,
          },
        ];

        const filtered = searchQuery
          ? mockPatients.filter(p =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.contact.includes(searchQuery)
            )
          : mockPatients;

        resolve(filtered);
      }, 500);
    });
  }

  async getDashboardStats() {
    // In production: return this.request('/worker/dashboard/stats');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalPatients: 125,
          vaccinatedToday: 8,
          upcomingVaccinations: 15,
          completedVaccinations: 342,
          polioVaccinations: 89,
          pendingRecords: 5,
        });
      }, 500);
    });
  }

  async getVaccineTypes() {
    // In production: return this.request('/vaccines/types');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, name: 'OPV (Oral Polio Vaccine)', doses: 4, description: 'Polio protection' },
          { id: 2, name: 'BCG', doses: 1, description: 'Tuberculosis protection' },
          { id: 3, name: 'Hepatitis B', doses: 3, description: 'Hepatitis B protection' },
          { id: 4, name: 'DPT', doses: 3, description: 'Diphtheria, Pertussis, Tetanus' },
          { id: 5, name: 'Measles', doses: 2, description: 'Measles protection' },
          { id: 6, name: 'IPV (Inactivated Polio Vaccine)', doses: 4, description: 'Polio protection (injected)' },
        ]);
      }, 300);
    });
  }

  // Supervisor-specific endpoints
  async getSupervisorStats() {
    // In production: return this.request('/supervisor/stats');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalVaccinations: 1250,
          completed: 980,
          pending: 180,
          missed: 90,
          totalWorkers: 25,
          activeWorkers: 20,
          totalPatients: 450,
          todayVaccinations: 45,
          thisWeekVaccinations: 280,
          thisMonthVaccinations: 1120,
          completionRate: 78.4,
          polioVaccinations: 890,
        });
      }, 500);
    });
  }

  async getAllWorkers() {
    // In production: return this.request('/supervisor/workers');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            name: 'Dr. Sarah Khan',
            email: 'sarah.khan@immunipak.pk',
            phone: '+92 300 1111111',
            assignedArea: 'Gulshan-e-Iqbal',
            totalPatients: 45,
            completedToday: 8,
            pendingVisits: 12,
            completionRate: 85.5,
            lastActive: '2024-04-15T10:30:00',
            status: 'active',
            location: { lat: 24.9207, lng: 67.0651 },
          },
          {
            id: 2,
            name: 'Dr. Ahmed Hassan',
            email: 'ahmed.hassan@immunipak.pk',
            phone: '+92 300 2222222',
            assignedArea: 'Bahria Town',
            totalPatients: 38,
            completedToday: 6,
            pendingVisits: 8,
            completionRate: 78.9,
            lastActive: '2024-04-15T09:15:00',
            status: 'active',
            location: { lat: 24.8007, lng: 67.1011 },
          },
          {
            id: 3,
            name: 'Dr. Fatima Ali',
            email: 'fatima.ali@immunipak.pk',
            phone: '+92 300 3333333',
            assignedArea: 'Clifton',
            totalPatients: 52,
            completedToday: 10,
            pendingVisits: 15,
            completionRate: 92.3,
            lastActive: '2024-04-15T11:00:00',
            status: 'active',
            location: { lat: 24.8000, lng: 67.0300 },
          },
          {
            id: 4,
            name: 'Dr. Zain Malik',
            email: 'zain.malik@immunipak.pk',
            phone: '+92 300 4444444',
            assignedArea: 'Defence',
            totalPatients: 42,
            completedToday: 5,
            pendingVisits: 10,
            completionRate: 71.4,
            lastActive: '2024-04-15T08:45:00',
            status: 'active',
            location: { lat: 24.8500, lng: 67.0400 },
          },
          {
            id: 5,
            name: 'Dr. Ayesha Sheikh',
            email: 'ayesha.sheikh@immunipak.pk',
            phone: '+92 300 5555555',
            assignedArea: 'PECHS',
            totalPatients: 35,
            completedToday: 4,
            pendingVisits: 7,
            completionRate: 68.6,
            lastActive: '2024-04-14T16:20:00',
            status: 'inactive',
            location: { lat: 24.8700, lng: 67.0500 },
          },
        ]);
      }, 500);
    });
  }

  async getSupervisorReports(dateRange = 'month') {
    // In production: return this.request(`/supervisor/reports?range=${dateRange}`);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          dailyData: [
            { date: '2024-04-01', completed: 35, pending: 12, missed: 3 },
            { date: '2024-04-02', completed: 42, pending: 8, missed: 2 },
            { date: '2024-04-03', completed: 38, pending: 15, missed: 5 },
            { date: '2024-04-04', completed: 45, pending: 10, missed: 2 },
            { date: '2024-04-05', completed: 40, pending: 12, missed: 4 },
            { date: '2024-04-06', completed: 48, pending: 7, missed: 1 },
            { date: '2024-04-07', completed: 35, pending: 18, missed: 6 },
          ],
          workerPerformance: [
            { workerId: 1, workerName: 'Dr. Sarah Khan', completed: 85, target: 100 },
            { workerId: 2, workerName: 'Dr. Ahmed Hassan', completed: 78, target: 100 },
            { workerId: 3, workerName: 'Dr. Fatima Ali', completed: 92, target: 100 },
            { workerId: 4, workerName: 'Dr. Zain Malik', completed: 71, target: 100 },
            { workerId: 5, workerName: 'Dr. Ayesha Sheikh', completed: 68, target: 100 },
          ],
          areaStats: [
            { area: 'Gulshan-e-Iqbal', completed: 185, pending: 45, missed: 12 },
            { area: 'Bahria Town', completed: 152, pending: 38, missed: 15 },
            { area: 'Clifton', completed: 198, pending: 52, missed: 8 },
            { area: 'Defence', completed: 142, pending: 42, missed: 18 },
            { area: 'PECHS', completed: 128, pending: 35, missed: 22 },
          ],
        });
      }, 500);
    });
  }

  async sendAlertToWorker(workerId, message) {
    // In production: return this.request(`/supervisor/workers/${workerId}/alert`, { method: 'POST', body: JSON.stringify({ message }) });
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Alert sent successfully' });
      }, 500);
    });
  }
}

export default new ApiService();

