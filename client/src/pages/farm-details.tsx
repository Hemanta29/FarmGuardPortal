import { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import { LocalStorageManager } from '@/lib/storage';
import type { Farm, Animal } from '@/lib/mockData';

export default function FarmDetails() {
  const [match, params] = useRoute('/farms/:id');
  const [farm, setFarm] = useState<Farm | null>(null);
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const loadFarmData = () => {
      if (!params?.id) return;
      
      const farmsData = LocalStorageManager.loadData('farms') || [];
      const animalsData = LocalStorageManager.loadData('animals') || [];
      
      const foundFarm = farmsData.find((f: Farm) => f.id === params.id);
      const farmAnimals = animalsData.filter((a: Animal) => a.farmId === params.id);
      
      setFarm(foundFarm || null);
      setAnimals(farmAnimals);
      setLoading(false);
    };

    loadFarmData();
  }, [params?.id]);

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

  if (!farm) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <h3 className="text-lg font-semibold text-foreground mb-2">Farm Not Found</h3>
        <p className="text-muted-foreground">The requested farm could not be found.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'animals', label: 'Animals', icon: '🐄' },
    { id: 'compliance', label: 'Compliance', icon: '✅' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="space-y-6">
      {/* Farm Header */}
      <div className="bg-card rounded-xl overflow-hidden border border-border hover-lift">
        {farm.image && (
          <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${farm.image})` }}>
            <div className="h-full bg-black/30 flex items-end p-6">
              <div className="text-white">
                <h1 className="text-3xl font-bold mb-2 font-display" data-testid="text-farm-name">
                  {farm.name}
                </h1>
                <p className="text-lg opacity-90" data-testid="text-farm-location">
                  📍 {farm.location.address}
                </p>
              </div>
            </div>
          </div>
        )}
        
        {!farm.image && (
          <div className="p-6">
            <h1 className="text-3xl font-bold text-foreground mb-2 font-display" data-testid="text-farm-name">
              {farm.name}
            </h1>
            <p className="text-muted-foreground" data-testid="text-farm-location">
              📍 {farm.location.address}
            </p>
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
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Farm Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Animals</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-total-animals">
                    {farm.totalAnimals}
                  </p>
                </div>
                <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-chart-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Farm Size</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-farm-size">
                    {farm.size}
                  </p>
                </div>
                <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Compliance</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-compliance-score">
                    {farm.complianceScore}%
                  </p>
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
                  <p className="text-muted-foreground text-sm">Established</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-established">
                    {farm.established}
                  </p>
                </div>
                <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Animal Distribution */}
          <div className="bg-card rounded-xl p-6 border border-border hover-lift">
            <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Animal Distribution</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(farm.animals).map(([type, count]) => (
                count > 0 && (
                  <div key={type} className="text-center">
                    <div className="text-4xl mb-2">
                      {type === 'cattle' ? '🐄' : type === 'goats' ? '🐐' : '🐔'}
                    </div>
                    <p className="text-2xl font-bold text-foreground" data-testid={`text-${type}-count`}>
                      {count}
                    </p>
                    <p className="text-sm text-muted-foreground capitalize">{type}</p>
                  </div>
                )
              ))}
            </div>
          </div>

          {/* Farm Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Farm Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type:</span>
                  <span className="font-medium text-foreground" data-testid="text-farm-type">{farm.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">License:</span>
                  <span className="font-medium text-foreground" data-testid="text-farm-license">{farm.license}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Inspection:</span>
                  <span className="font-medium text-foreground" data-testid="text-last-inspection">
                    {new Date(farm.lastInspection).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Certifications:</span>
                  <div className="flex space-x-2">
                    {farm.certifications.map(cert => (
                      <span key={cert} className="px-2 py-1 bg-chart-1/20 text-chart-1 rounded-full text-xs">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border hover-lift">
              <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-foreground" data-testid="text-farm-phone">{farm.contact.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-foreground" data-testid="text-farm-email">{farm.contact.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-foreground" data-testid="text-farm-address">{farm.location.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'animals' && (
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Farm Animals</h3>
          {animals.length > 0 ? (
            <div className="space-y-4">
              {animals.map(animal => (
                <div key={animal.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${animal.type === 'Cattle' ? 'bg-chart-1' : 'bg-chart-2'} rounded-lg flex items-center justify-center`}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-foreground" data-testid={`text-animal-${animal.id}-name`}>
                        {animal.name} #{animal.id}
                      </p>
                      <p className="text-sm text-muted-foreground">{animal.breed}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`status-indicator ${animal.healthStatus === 'Healthy' ? 'status-healthy' : 'status-warning'}`}></span>
                    <span className="text-sm text-foreground">{animal.healthStatus}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No animals found for this farm</p>
            </div>
          )}
        </div>
      )}

      {(activeTab === 'compliance' || activeTab === 'settings') && (
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">
            {activeTab === 'compliance' ? 'Compliance Information' : 'Farm Settings'}
          </h3>
          <p className="text-muted-foreground">
            {activeTab === 'compliance' 
              ? 'Compliance details and reports will be displayed here.'
              : 'Farm settings and configuration options will be available here.'}
          </p>
        </div>
      )}
    </div>
  );
}
