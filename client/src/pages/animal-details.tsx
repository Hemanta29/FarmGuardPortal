import { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { LocalStorageManager } from '@/lib/storage';
import { generateAnimalQR } from '@/hooks/useQRScanner';
import type { Animal, Treatment, Farm } from '@/lib/mockData';

export default function AnimalDetails() {
  const [match, params] = useRoute('/animals/:id');
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [farm, setFarm] = useState<Farm | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showQRCode, setShowQRCode] = useState(false);

  useEffect(() => {
    const loadAnimalData = () => {
      if (!params?.id) return;
      
      const animalsData = LocalStorageManager.loadData('animals') || [];
      const treatmentsData = LocalStorageManager.loadData('treatments') || [];
      const farmsData = LocalStorageManager.loadData('farms') || [];
      
      const foundAnimal = animalsData.find((a: Animal) => a.id === params.id);
      const animalTreatments = treatmentsData.filter((t: Treatment) => t.animalId === params.id);
      const animalFarm = foundAnimal ? farmsData.find((f: Farm) => f.id === foundAnimal.farmId) : null;
      
      setAnimal(foundAnimal || null);
      setTreatments(animalTreatments);
      setFarm(animalFarm || null);
      setLoading(false);
    };

    loadAnimalData();
  }, [params?.id]);

  const generateQRCodeData = () => {
    if (!animal || !farm) return '';
    return generateAnimalQR(animal.id, animal.name, animal.farmId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Healthy': return 'status-healthy';
      case 'Under Treatment': return 'status-warning';
      case 'Sick': return 'status-critical';
      case 'Recovery': return 'status-warning';
      default: return 'status-healthy';
    }
  };

  const getComplianceColor = (status: string) => {
    switch (status) {
      case 'Safe': return 'text-chart-1 bg-chart-1/20';
      case 'Withdrawal': return 'text-chart-2 bg-chart-2/20';
      case 'Violation': return 'text-destructive bg-destructive/20';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="loading-skeleton h-8 w-64 rounded"></div>
        <div className="loading-skeleton h-64 rounded-xl"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="loading-skeleton h-32 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <h3 className="text-lg font-semibold text-foreground mb-2">Animal Not Found</h3>
        <p className="text-muted-foreground mb-4">The requested animal could not be found.</p>
        <Link href="/animals" className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors inline-block">
          Back to Animals
        </Link>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'treatments', label: 'Treatments', icon: '💉' },
    { id: 'health', label: 'Health Records', icon: '🩺' },
    { id: 'qr-code', label: 'QR Code', icon: '📱' }
  ];

  return (
    <div className="space-y-6">
      {/* Animal Header */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 ${animal.type === 'Cattle' ? 'bg-chart-1' : animal.type === 'Goat' ? 'bg-chart-2' : 'bg-chart-3'} rounded-lg flex items-center justify-center`}>
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground font-display" data-testid="text-animal-name">
                {animal.name}
              </h1>
              <p className="text-lg text-muted-foreground" data-testid="text-animal-id">
                ID: {animal.id} • {animal.breed}
              </p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-2">
                  <span className={`status-indicator ${getStatusColor(animal.healthStatus)}`}></span>
                  <span className="text-sm text-foreground" data-testid="text-health-status">{animal.healthStatus}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${getComplianceColor(animal.complianceStatus)}`} data-testid="text-compliance-status">
                  {animal.complianceStatus}
                </span>
              </div>
            </div>
          </div>
          <div className="flex space-x-3">
            <Link 
              href={`/add-treatment?animalId=${animal.id}`}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              data-testid="button-add-treatment"
            >
              <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add Treatment
            </Link>
            <button 
              onClick={() => setShowQRCode(true)}
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors"
              data-testid="button-show-qr"
            >
              <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
              QR Code
            </button>
          </div>
        </div>

        {farm && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            <Link href={`/farms/${farm.id}`} className="hover:text-primary transition-colors" data-testid="link-farm">
              {farm.name}
            </Link>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-card rounded-xl p-1 border border-border">
        <div className="flex space-x-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
              data-testid={`button-tab-${tab.id}`}
            >
              <span>{tab.icon}</span>
              <span className="font-medium hide-mobile">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Animal Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Age</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-animal-age">{animal.age}</p>
                </div>
                <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Weight</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-animal-weight">{animal.weight}kg</p>
                </div>
                <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Treatments</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-treatment-count">{treatments.length}</p>
                </div>
                <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {animal.milkProduction && (
              <div className="bg-card rounded-xl p-6 border border-border hover-lift">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Daily Milk</p>
                    <p className="text-2xl font-bold text-foreground" data-testid="text-milk-production">
                      {animal.milkProduction.daily}L
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-chart-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Animal Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Basic Information</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium text-foreground" data-testid="text-animal-type">{animal.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Breed:</span>
                  <span className="font-medium text-foreground" data-testid="text-animal-breed">{animal.breed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gender:</span>
                  <span className="font-medium text-foreground" data-testid="text-animal-gender">{animal.gender}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Birth Date:</span>
                  <span className="font-medium text-foreground" data-testid="text-birth-date">
                    {new Date(animal.birthDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="font-medium text-foreground" data-testid="text-animal-status">{animal.status}</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Identification</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Animal ID:</span>
                  <span className="font-medium text-foreground font-mono" data-testid="text-animal-id-code">{animal.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">QR Code:</span>
                  <span className="font-medium text-foreground font-mono" data-testid="text-qr-code">{animal.qrCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">RFID Tag:</span>
                  <span className="font-medium text-foreground font-mono" data-testid="text-rfid-tag">{animal.rfidTag}</span>
                </div>
                {animal.withdrawalDate && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Withdrawal Ends:</span>
                    <span className="font-medium text-chart-2" data-testid="text-withdrawal-date">
                      {new Date(animal.withdrawalDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Milk Production Details */}
          {animal.milkProduction && (
            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Milk Production</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-1 mb-2" data-testid="text-daily-milk">
                    {animal.milkProduction.daily}L
                  </div>
                  <p className="text-sm text-muted-foreground">Daily Production</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-2 mb-2" data-testid="text-monthly-milk">
                    {animal.milkProduction.monthly}L
                  </div>
                  <p className="text-sm text-muted-foreground">Monthly Average</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-chart-3 mb-2" data-testid="text-lactation-cycle">
                    {animal.milkProduction.lactationCycle}
                  </div>
                  <p className="text-sm text-muted-foreground">Lactation Cycle</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'treatments' && (
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground font-display">Treatment History</h3>
              <Link 
                href={`/add-treatment?animalId=${animal.id}`}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm"
                data-testid="button-add-new-treatment"
              >
                Add Treatment
              </Link>
            </div>
            
            {treatments.length > 0 ? (
              <div className="space-y-4">
                {treatments.map(treatment => (
                  <div key={treatment.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground" data-testid={`text-treatment-${treatment.id}-drug`}>
                          {treatment.drugName}
                        </h4>
                        <p className="text-sm text-muted-foreground" data-testid={`text-treatment-${treatment.id}-reason`}>
                          {treatment.reason}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        treatment.complianceStatus === 'Completed' ? 'bg-chart-1/20 text-chart-1' :
                        treatment.complianceStatus === 'Ongoing' ? 'bg-chart-2/20 text-chart-2' :
                        'bg-chart-5/20 text-chart-5'
                      }`} data-testid={`text-treatment-${treatment.id}-status`}>
                        {treatment.complianceStatus}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Date: </span>
                        <span className="text-foreground" data-testid={`text-treatment-${treatment.id}-date`}>
                          {new Date(treatment.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Dosage: </span>
                        <span className="text-foreground" data-testid={`text-treatment-${treatment.id}-dosage`}>
                          {treatment.dosage}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration: </span>
                        <span className="text-foreground" data-testid={`text-treatment-${treatment.id}-duration`}>
                          {treatment.duration}
                        </span>
                      </div>
                    </div>
                    
                    {treatment.veterinarian && (
                      <div className="mt-3 text-sm">
                        <span className="text-muted-foreground">Veterinarian: </span>
                        <span className="text-foreground" data-testid={`text-treatment-${treatment.id}-vet`}>
                          {treatment.veterinarian.name}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-muted-foreground">No treatments recorded</p>
                <p className="text-sm text-muted-foreground mt-1">Add the first treatment for this animal</p>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'health' && (
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Vaccination Records</h3>
            {animal.vaccinations && animal.vaccinations.length > 0 ? (
              <div className="space-y-4">
                {animal.vaccinations.map((vaccination, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground" data-testid={`text-vaccination-${index}-name`}>
                        {vaccination.vaccine}
                      </h4>
                      <span className="text-sm text-chart-1 bg-chart-1/20 px-2 py-1 rounded-full">
                        Completed
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Administered: </span>
                        <span className="text-foreground" data-testid={`text-vaccination-${index}-date`}>
                          {new Date(vaccination.date).toLocaleDateString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Next Due: </span>
                        <span className="text-foreground" data-testid={`text-vaccination-${index}-next`}>
                          {new Date(vaccination.nextDue).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.871 4A17.926 17.926 0 003 12c0 2.874.673 5.59 1.871 8m14.13 0a17.926 17.926 0 001.87-8c0-2.874-.673-5.59-1.87-8M9 9h1.246a1 1 0 01.961.725l1.586 5.55a1 1 0 00.961.725H15" />
                </svg>
                <p className="text-muted-foreground">No vaccination records</p>
                <p className="text-sm text-muted-foreground mt-1">Vaccination history will appear here</p>
              </div>
            )}
          </div>

          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Health Timeline</h3>
            <div className="text-center py-8">
              <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <p className="text-muted-foreground">Health timeline coming soon</p>
              <p className="text-sm text-muted-foreground mt-1">Detailed health tracking will be available here</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'qr-code' && (
        <div className="bg-card rounded-xl p-8 border border-border hover-lift text-center">
          <h3 className="text-lg font-semibold text-foreground mb-6 font-display">Animal QR Code</h3>
          <div className="max-w-md mx-auto">
            <div className="w-64 h-64 bg-muted rounded-lg mx-auto mb-6 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                </svg>
                <p className="text-muted-foreground">QR Code will be generated here</p>
                <p className="text-xs text-muted-foreground mt-2">Contains animal ID and basic information</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">QR Code Data:</p>
                <p className="font-mono text-xs text-foreground break-all" data-testid="text-qr-data">
                  {generateQRCodeData()}
                </p>
              </div>
              
              <div className="flex space-x-4 justify-center">
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-testid="button-download-qr">
                  <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download
                </button>
                <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors" data-testid="button-print-qr">
                  <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRCode && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-xl p-8 max-w-md w-full">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-6 font-display">
                QR Code for {animal.name}
              </h3>
              <div className="w-64 h-64 bg-muted rounded-lg mx-auto mb-6 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                  <p className="text-muted-foreground">QR Code Preview</p>
                </div>
              </div>
              
              <div className="flex space-x-4 justify-center">
                <button 
                  onClick={() => setShowQRCode(false)}
                  className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors"
                  data-testid="button-close-qr-modal"
                >
                  Close
                </button>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-testid="button-download-qr-modal">
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
