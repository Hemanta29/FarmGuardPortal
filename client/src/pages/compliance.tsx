import { useState, useEffect } from 'react';
import { LocalStorageManager } from '@/lib/storage';
import type { Treatment, Animal } from '@/lib/mockData';

export default function Compliance() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const loadData = () => {
      const treatmentsData = LocalStorageManager.loadData('treatments') || [];
      const animalsData = LocalStorageManager.loadData('animals') || [];
      setTreatments(treatmentsData);
      setAnimals(animalsData);
      setLoading(false);
    };

    loadData();
  }, []);

  const complianceStats = {
    overallCompliance: 97.8,
    activeWithdrawals: animals.filter(a => a.complianceStatus === 'Withdrawal').length,
    violations: treatments.filter(t => t.complianceStatus === 'Violation').length,
    pendingReviews: treatments.filter(t => t.complianceStatus === 'Pending').length
  };

  // Generate calendar data
  const generateCalendarData = () => {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const calendarData = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      calendarData.push({ day: null, events: [] });
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayEvents = [];
      
      // Check for withdrawal dates
      treatments.forEach(treatment => {
        if (treatment.safeDate) {
          const safeDate = new Date(treatment.safeDate);
          if (safeDate.getDate() === day && safeDate.getMonth() === month && safeDate.getFullYear() === year) {
            dayEvents.push({ type: 'withdrawal', treatment });
          }
        }
      });
      
      calendarData.push({ day, events: dayEvents });
    }
    
    return calendarData;
  };

  const calendarData = generateCalendarData();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="loading-skeleton h-8 w-64 rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="loading-skeleton h-32 rounded-xl"></div>
          ))}
        </div>
        <div className="loading-skeleton h-96 rounded-xl"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2 font-display">Compliance Dashboard</h2>
        <p className="text-muted-foreground">Monitor MRL compliance and withdrawal periods</p>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Overall Compliance</h3>
            <span className="status-indicator status-healthy"></span>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-chart-1 mb-2" data-testid="text-overall-compliance">
              {complianceStats.overallCompliance}%
            </div>
            <p className="text-sm text-muted-foreground">Above industry standard</p>
          </div>
        </div>
        
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Active Withdrawals</h3>
            <span className={`status-indicator ${complianceStats.activeWithdrawals > 0 ? 'status-warning' : 'status-healthy'}`}></span>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-chart-2 mb-2" data-testid="text-active-withdrawals">
              {complianceStats.activeWithdrawals}
            </div>
            <p className="text-sm text-muted-foreground">Animals in withdrawal</p>
          </div>
        </div>
        
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Violations</h3>
            <span className={`status-indicator ${complianceStats.violations > 0 ? 'status-critical' : 'status-healthy'}`}></span>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-chart-1 mb-2" data-testid="text-violations">
              {complianceStats.violations}
            </div>
            <p className="text-sm text-muted-foreground">Last 30 days</p>
          </div>
        </div>
      </div>

      {/* Withdrawal Calendar */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground font-display">Withdrawal Calendar</h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              data-testid="button-prev-month"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="font-semibold text-foreground" data-testid="text-calendar-month">
              {monthNames[selectedDate.getMonth()]} {selectedDate.getFullYear()}
            </span>
            <button
              onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              data-testid="button-next-month"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center text-sm mb-4">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-2 font-semibold text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center text-sm">
          {calendarData.map((cell, index) => (
            <div
              key={index}
              className={`p-2 h-10 flex items-center justify-center relative ${
                cell.day
                  ? cell.events.length > 0
                    ? 'bg-chart-1/20 text-chart-1 rounded font-medium'
                    : 'text-foreground hover:bg-muted rounded cursor-pointer'
                  : 'text-muted-foreground'
              }`}
              data-testid={cell.day ? `calendar-day-${cell.day}` : `calendar-empty-${index}`}
            >
              {cell.day}
              {cell.events.length > 0 && (
                <div className="absolute top-1 right-1 w-2 h-2 bg-chart-1 rounded-full"></div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-chart-1 rounded"></div>
            <span>Withdrawal ends</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-chart-2 rounded"></div>
            <span>Treatment scheduled</span>
          </div>
        </div>
      </div>

      {/* Compliance Alerts */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Recent Compliance Activity</h3>
        <div className="space-y-4">
          {animals
            .filter(animal => animal.complianceStatus === 'Withdrawal')
            .slice(0, 5)
            .map(animal => (
              <div key={animal.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-chart-2 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-foreground" data-testid={`text-withdrawal-animal-${animal.id}`}>
                      {animal.name} #{animal.id}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Withdrawal period active
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">
                    {animal.withdrawalDate ? 
                      `Ends ${new Date(animal.withdrawalDate).toLocaleDateString()}` : 
                      'Date TBD'
                    }
                  </p>
                  <span className="status-indicator status-warning mr-2"></span>
                </div>
              </div>
            ))}
          
          {animals.filter(animal => animal.complianceStatus === 'Withdrawal').length === 0 && (
            <div className="text-center py-8">
              <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-muted-foreground">No active withdrawal periods</p>
              <p className="text-sm text-muted-foreground mt-1">All animals are compliant</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
