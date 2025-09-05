import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { LocalStorageManager } from '@/lib/storage';
import type { Animal } from '@/lib/mockData';

export default function Animals() {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  useEffect(() => {
    const loadAnimals = () => {
      const animalsData = LocalStorageManager.loadData('animals') || [];
      setAnimals(animalsData);
      setLoading(false);
    };

    loadAnimals();
  }, []);

  const filteredAnimals = animals.filter(animal => {
    const matchesSearch = animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         animal.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || animal.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const animalStats = {
    cattle: animals.filter(a => a.type === 'Cattle').length,
    goats: animals.filter(a => a.type === 'Goat').length,
    poultry: animals.filter(a => a.type === 'Poultry').length
  };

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
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground font-display">Animal Management</h2>
          <p className="text-muted-foreground">Manage your livestock inventory and health records</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-testid="button-add-animal">
          <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Animal
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search animals by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
            data-testid="input-animal-search"
          />
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring"
          data-testid="select-animal-filter"
        >
          <option value="all">All Types</option>
          <option value="cattle">Cattle</option>
          <option value="goat">Goats</option>
          <option value="poultry">Poultry</option>
        </select>
      </div>

      {/* Animal Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Cattle</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-cattle-count">{animalStats.cattle}</p>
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
              <p className="text-muted-foreground text-sm">Goats</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-goats-count">{animalStats.goats}</p>
            </div>
            <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Poultry</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-poultry-count">{animalStats.poultry}</p>
            </div>
            <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Animals Table */}
      <div className="data-table">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4">Animal</th>
                <th className="text-left p-4 hide-mobile">Type</th>
                <th className="text-left p-4 hide-mobile">Health Status</th>
                <th className="text-left p-4">Last Treatment</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnimals.map((animal) => {
                const typeColors = {
                  'Cattle': 'bg-chart-1/20 text-chart-1',
                  'Goat': 'bg-chart-2/20 text-chart-2',
                  'Poultry': 'bg-chart-3/20 text-chart-3'
                };

                const statusColors = {
                  'Healthy': 'status-healthy',
                  'Under Treatment': 'status-warning',
                  'Sick': 'status-critical',
                  'Recovery': 'status-warning'
                };

                return (
                  <tr key={animal.id} className="border-b border-border hover:bg-muted/50 transition-colors" data-testid={`row-animal-${animal.id}`}>
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${animal.type === 'Cattle' ? 'bg-chart-1' : animal.type === 'Goat' ? 'bg-chart-2' : 'bg-chart-3'} rounded-lg flex items-center justify-center`}>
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
                    </td>
                    <td className="p-4 hide-mobile">
                      <span className={`px-2 py-1 rounded-full text-sm ${typeColors[animal.type as keyof typeof typeColors] || 'bg-muted text-muted-foreground'}`}>
                        {animal.type}
                      </span>
                    </td>
                    <td className="p-4 hide-mobile">
                      <div className="flex items-center">
                        <span className={`status-indicator ${statusColors[animal.healthStatus as keyof typeof statusColors] || 'status-healthy'}`}></span>
                        <span className="text-sm">{animal.healthStatus}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {animal.lastTreatment ? (
                        <div>
                          <p className="text-sm text-foreground">
                            {new Date(animal.lastTreatment).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-muted-foreground">Treatment logged</p>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No recent treatment</p>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-2">
                        <Link
                          href={`/animals/${animal.id}`}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                          data-testid={`button-view-animal-${animal.id}`}
                        >
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Link>
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid={`button-qr-animal-${animal.id}`}>
                          <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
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

      {filteredAnimals.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3 className="text-lg font-semibold text-foreground mb-2">No animals found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery || filterType !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'Get started by adding your first animal'}
          </p>
          {(!searchQuery && filterType === 'all') && (
            <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              Add Animal
            </button>
          )}
        </div>
      )}
    </div>
  );
}
