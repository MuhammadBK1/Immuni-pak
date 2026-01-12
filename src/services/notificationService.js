// Notification service for vaccination reminders

class NotificationService {
  constructor() {
    this.permission = null;
    this.checkPermission();
  }

  async checkPermission() {
    if ('Notification' in window) {
      this.permission = Notification.permission;
    }
  }

  async requestPermission() {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    const permission = await Notification.requestPermission();
    this.permission = permission;
    return permission === 'granted';
  }

  async scheduleReminder(vaccination, daysBefore = 1) {
    const hasPermission = await this.requestPermission();
    if (!hasPermission) {
      console.log('Notification permission not granted');
      return false;
    }

    // Calculate reminder date
    const dueDate = new Date(vaccination.nextDueDate);
    const reminderDate = new Date(dueDate);
    reminderDate.setDate(reminderDate.getDate() - daysBefore);

    const now = new Date();
    if (reminderDate <= now) {
      // Reminder is due now or in the past
      this.showNotification(vaccination);
      return true;
    }

    // Store reminder for later
    const reminders = JSON.parse(localStorage.getItem('vaccination_reminders') || '[]');
    reminders.push({
      id: vaccination.id,
      vaccinationName: vaccination.name,
      dueDate: vaccination.nextDueDate,
      reminderDate: reminderDate.toISOString(),
      notified: false,
    });
    localStorage.setItem('vaccination_reminders', JSON.stringify(reminders));

    // Check reminders periodically
    this.checkReminders();
    return true;
  }

  checkReminders() {
    const reminders = JSON.parse(localStorage.getItem('vaccination_reminders') || '[]');
    const now = new Date();

    reminders.forEach(reminder => {
      if (!reminder.notified && new Date(reminder.reminderDate) <= now) {
        this.showNotification({
          name: reminder.vaccinationName,
          nextDueDate: reminder.dueDate,
        });
        reminder.notified = true;
      }
    });

    localStorage.setItem('vaccination_reminders', JSON.stringify(reminders));
  }

  showNotification(vaccination) {
    if (this.permission !== 'granted') return;

    const notification = new Notification('Vaccination Reminder', {
      body: `${vaccination.name} is due on ${vaccination.nextDueDate}. Don't forget to schedule your appointment!`,
      icon: '/vite.svg',
      badge: '/vite.svg',
      tag: `vaccination-${vaccination.id}`,
      requireInteraction: false,
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    setTimeout(() => notification.close(), 5000);
  }

  // Check for upcoming vaccinations and schedule reminders
  async scheduleUpcomingReminders(vaccinations) {
    const upcoming = vaccinations.filter(v => v.status === 'Upcoming');
    
    for (const vaccination of upcoming) {
      await this.scheduleReminder(vaccination, 1); // Remind 1 day before
    }
  }
}

export default new NotificationService();

