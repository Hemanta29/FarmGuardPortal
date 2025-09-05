import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LocalStorageManager } from '@/lib/storage';
import type { Farm } from '@/lib/mockData';

export default function Farms() {
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFarms = () => {
      const farmsData = LocalStorageManager.loadData('farms') || [];
      setFarms(farmsData);
      setLoading(false);
    };

    loadFarms();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="loading-skeleton h-8 w-64 rounded"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="loading-skeleton h-64 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground font-display">Farm Management</h2>
          <p className="text-muted-foreground">Manage your farm locations and details</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-testid="button-add-farm">
          <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Farm
        </button>
      </div>

      {/* Farm Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {farms.map((farm) => (
          <div key={farm.id} className="bg-card rounded-xl border border-border overflow-hidden hover-lift" data-testid={`card-farm-${farm.id}`}>
            {farm.image && (
              <img 
                src={farm.image} 
                alt={farm.name} 
                className="w-full h-48 object-cover"
                data-testid={`img-farm-${farm.id}`}
              />
            )}
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground font-display" data-testid={`text-farm-${farm.id}-name`}>
                  {farm.name}
                </h3>
                <span className="px-3 py-1 bg-chart-1/20 text-chart-1 rounded-full text-sm" data-testid={`status-farm-${farm.id}`}>
                  Active
                </span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-foreground" data-testid={`text-farm-${farm.id}-location`}>
                    {farm.location.address}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span className="text-sm text-foreground" data-testid={`text-farm-${farm.id}-size`}>
                    {farm.size}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-4 h-4 text-muted-foreground" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                  </svg>
                  <span className="text-sm text-foreground" data-testid={`text-farm-${farm.id}-animals`}>
                    {farm.totalAnimals} animals
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Compliance</p>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 bg-muted rounded-full h-2">
                      <div 
                        className="bg-chart-1 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${farm.complianceScore}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-chart-1" data-testid={`text-farm-${farm.id}-compliance`}>
                      {farm.complianceScore}%
                    </span>
                  </div>
                </div>
                <Link 
                  href={`/farms/${farm.id}`}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  data-testid={`button-view-farm-${farm.id}`}
                >
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {farms.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <h3 className="text-lg font-semibold text-foreground mb-2">No farms found</h3>
          <p className="text-muted-foreground mb-4">Get started by adding your first farm</p>
          <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Add Farm
          </button>
        </div>
      )}
    </div>
  );
}
