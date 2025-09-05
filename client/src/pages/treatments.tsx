import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LocalStorageManager } from '@/lib/storage';
import { TreatmentHistoryChart } from '@/components/Charts';
import type { Treatment, Animal } from '@/lib/mockData';

export default function Treatments() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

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

  const getAnimalName = (animalId: string) => {
    const animal = animals.find(a => a.id === animalId);
    return animal ? animal.name : 'Unknown Animal';
  };

  const filteredTreatments = treatments.filter(treatment => {
    const animalName = getAnimalName(treatment.animalId);
    const matchesSearch = animalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         treatment.drugName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         treatment.animalId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || treatment.complianceStatus.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const treatmentStats = {
    total: treatments.length,
    ongoing: treatments.filter(t => t.complianceStatus === 'Ongoing').length,
    completed: treatments.filter(t => t.complianceStatus === 'Completed').length,
    pending: treatments.filter(t => t.complianceStatus === 'Pending').length
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="loading-skeleton h-8 w-64 rounded"></div>
        <div className="loading-skeleton h-64 rounded-xl"></div>
        <div className="loading-skeleton h-96 rounded-xl"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground font-display">Treatment Management</h2>
          <p className="text-muted-foreground">Track AMU treatments and ensure compliance</p>
        </div>
        <Link href="/add-treatment" className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-testid="button-record-treatment">
          <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Record Treatment
        </Link>
      </div>

      {/* Treatment Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Treatments</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-total-treatments">{treatmentStats.total}</p>
            </div>
            <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Ongoing</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-ongoing-treatments">{treatmentStats.ongoing}</p>
            </div>
            <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Completed</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-completed-treatments">{treatmentStats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Pending</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-pending-treatments">{treatmentStats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-chart-5/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search treatments by animal, drug, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
            data-testid="input-treatment-search"
          />
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring"
          data-testid="select-treatment-status"
        >
          <option value="all">All Status</option>
          <option value="ongoing">Ongoing</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Treatment History Chart */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Treatment Analytics</h3>
        <TreatmentHistoryChart />
      </div>

      {/* Treatments Table */}
      <div className="data-table">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4">Animal</th>
                <th className="text-left p-4 hide-mobile">Drug</th>
                <th className="text-left p-4 hide-mobile">Date</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4 hide-mobile">Withdrawal Date</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTreatments.map((treatment) => {
                const statusColors = {
                  'Completed': 'bg-chart-1/20 text-chart-1',
                  'Ongoing': 'bg-chart-2/20 text-chart-2',
                  'Pending': 'bg-chart-5/20 text-chart-5',
                  'Violation': 'bg-destructive/20 text-destructive'
                };

                return (
                  <tr key={treatment.id} className="border-b border-border hover:bg-muted/50 transition-colors" data-testid={`row-treatment-${treatment.id}`}>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-chart-1 rounded-lg flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-foreground" data-testid={`text-treatment-${treatment.id}-animal`}>
                            {getAnimalName(treatment.animalId)}
                          </p>
                          <p className="text-sm text-muted-foreground">#{treatment.animalId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hide-mobile">
                      <div>
                        <p className="font-medium text-foreground">{treatment.drugName}</p>
                        <p className="text-sm text-muted-foreground">{treatment.dosage}</p>
                      </div>
                    </td>
                    <td className="p-4 hide-mobile">
                      <p className="text-sm text-foreground">
                        {new Date(treatment.date).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-sm ${statusColors[treatment.complianceStatus as keyof typeof statusColors] || 'bg-muted text-muted-foreground'}`}>
                        {treatment.complianceStatus}
                      </span>
                    </td>
                    <td className="p-4 hide-mobile">
                      {treatment.safeDate ? (
                        <p className="text-sm text-foreground">
                          {new Date(treatment.safeDate).toLocaleDateString()}
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground">N/A</p>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid={`button-view-treatment-${treatment.id}`}>
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid={`button-edit-treatment-${treatment.id}`}>
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {filteredTreatments.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-lg font-semibold text-foreground mb-2">No treatments found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || statusFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'Get started by recording your first treatment'}
          </p>
          {(!searchQuery && statusFilter === 'all') && (
            <Link href="/add-treatment" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors inline-block">
              Record Treatment
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
