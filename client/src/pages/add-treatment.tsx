import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { LocalStorageManager, autoSave } from '@/lib/storage';
import type { Animal, Drug, Treatment } from '@/lib/mockData';

export default function AddTreatment() {
  const [location] = useLocation();
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnimal, setSelectedAnimal] = useState<string>('');
  const [selectedDrug, setSelectedDrug] = useState<string>('');
  const [aiSuggestion, setAiSuggestion] = useState<any>(null);
  const [showAiRecommendation, setShowAiRecommendation] = useState(false);
  const [formData, setFormData] = useState({
    animalId: '',
    drugId: '',
    drugName: '',
    dosage: '',
    route: 'Intramuscular',
    duration: '',
    frequency: 'Once daily',
    reason: '',
    symptoms: [''],
    notes: '',
    veterinarianName: 'Dr. Anil Verma',
    veterinarianLicense: 'VET-MH-2020-156'
  });

  useEffect(() => {
    const loadData = () => {
      const animalsData = LocalStorageManager.loadData('animals') || [];
      const drugsData = LocalStorageManager.loadData('drugs') || [];
      setAnimals(animalsData);
      setDrugs(drugsData);
      
      // Get animal ID from URL parameters
      const urlParams = new URLSearchParams(window.location.search);
      const animalId = urlParams.get('animalId');
      if (animalId) {
        setSelectedAnimal(animalId);
        setFormData(prev => ({ ...prev, animalId }));
      }
      
      setLoading(false);
    };

    loadData();
  }, []);

  useEffect(() => {
    if (selectedAnimal && selectedDrug) {
      generateAiSuggestion();
    }
  }, [selectedAnimal, selectedDrug]);

  const generateAiSuggestion = () => {
    const animal = animals.find(a => a.id === selectedAnimal);
    const drug = drugs.find(d => d.id === selectedDrug);
    
    if (!animal || !drug) return;

    // Simulate AI calculation
    const baseRate = drug.dosageRange[animal.type.toLowerCase() as keyof typeof drug.dosageRange];
    if (!baseRate) return;

    const weightAdjustedDose = (baseRate.min + baseRate.max) / 2 * (animal.weight / 100);
    const withdrawalPeriod = drug.withdrawalPeriods[animal.type.toLowerCase() as keyof typeof drug.withdrawalPeriods];
    
    const suggestion = {
      recommendedDosage: `${Math.round(weightAdjustedDose * 100) / 100}${baseRate.unit}`,
      withdrawalPeriod: withdrawalPeriod ? withdrawalPeriod.milk || withdrawalPeriod.meat : 7,
      confidence: 95,
      alternatives: drugs.filter(d => d.category === drug.category && d.id !== drug.id).slice(0, 2),
      warnings: [
        'Monitor animal for adverse reactions',
        'Ensure proper withdrawal period is observed',
        'Follow up in 2-3 days'
      ]
    };
    
    setAiSuggestion(suggestion);
    setShowAiRecommendation(true);
    setFormData(prev => ({
      ...prev,
      dosage: suggestion.recommendedDosage,
      drugName: drug.name
    }));
  };

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSymptomChange = (index: number, value: string) => {
    const newSymptoms = [...formData.symptoms];
    newSymptoms[index] = value;
    setFormData(prev => ({
      ...prev,
      symptoms: newSymptoms
    }));
  };

  const addSymptom = () => {
    setFormData(prev => ({
      ...prev,
      symptoms: [...prev.symptoms, '']
    }));
  };

  const removeSymptom = (index: number) => {
    const newSymptoms = formData.symptoms.filter((_, i) => i !== index);
    setFormData(prev => ({
      ...prev,
      symptoms: newSymptoms.length > 0 ? newSymptoms : ['']
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTreatment: Treatment = {
      id: `TRT${Date.now()}`,
      animalId: formData.animalId,
      farmId: animals.find(a => a.id === formData.animalId)?.farmId || '',
      date: new Date().toISOString(),
      drugName: formData.drugName,
      drugId: formData.drugId,
      dosage: formData.dosage,
      route: formData.route,
      duration: formData.duration,
      frequency: formData.frequency,
      reason: formData.reason,
      symptoms: formData.symptoms.filter(s => s.trim() !== ''),
      veterinarian: {
        id: 'vet001',
        name: formData.veterinarianName,
        license: formData.veterinarianLicense
      },
      withdrawalPeriod: aiSuggestion?.withdrawalPeriod || 7,
      safeDate: new Date(Date.now() + (aiSuggestion?.withdrawalPeriod || 7) * 24 * 60 * 60 * 1000).toISOString(),
      complianceStatus: 'Ongoing',
      cost: 0,
      notes: formData.notes,
      images: [],
      approved: true
    };
    
    // Save treatment
    const existingTreatments = LocalStorageManager.loadData('treatments') || [];
    const updatedTreatments = [...existingTreatments, newTreatment];
    autoSave('treatments', updatedTreatments);
    
    // Update animal status
    const updatedAnimals = animals.map(animal => 
      animal.id === formData.animalId 
        ? { 
            ...animal, 
            healthStatus: 'Under Treatment' as const,
            complianceStatus: aiSuggestion?.withdrawalPeriod > 0 ? 'Withdrawal' as const : 'Safe' as const,
            withdrawalDate: aiSuggestion?.withdrawalPeriod > 0 ? newTreatment.safeDate : undefined,
            lastTreatment: newTreatment.date,
            treatments: [...(animal.treatments || []), newTreatment.id]
          }
        : animal
    );
    autoSave('animals', updatedAnimals);
    
    // Navigate back to treatments or animal details
    window.location.href = formData.animalId ? `#/animals/${formData.animalId}` : '#/treatments';
  };

  const selectedAnimalData = animals.find(a => a.id === selectedAnimal);
  const selectedDrugData = drugs.find(d => d.id === selectedDrug);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="loading-skeleton h-8 w-64 rounded"></div>
        <div className="loading-skeleton h-96 rounded-xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground font-display">Add Treatment</h2>
          <p className="text-muted-foreground">Record a new treatment with AI-powered recommendations</p>
        </div>
        <Link href="/treatments" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-back-treatments">
          ← Back to Treatments
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Animal Selection */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Select Animal</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Animal</label>
              <select
                value={selectedAnimal}
                onChange={(e) => {
                  setSelectedAnimal(e.target.value);
                  setFormData(prev => ({ ...prev, animalId: e.target.value }));
                }}
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="select-animal"
              >
                <option value="">Select an animal</option>
                {animals.map(animal => (
                  <option key={animal.id} value={animal.id}>
                    {animal.name} - {animal.id} ({animal.type})
                  </option>
                ))}
              </select>
            </div>
            
            {selectedAnimalData && (
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-2" data-testid="text-selected-animal-name">
                  {selectedAnimalData.name}
                </h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Type: {selectedAnimalData.type}</p>
                  <p>Breed: {selectedAnimalData.breed}</p>
                  <p>Weight: {selectedAnimalData.weight}kg</p>
                  <p>Health Status: <span className={`${selectedAnimalData.healthStatus === 'Healthy' ? 'text-chart-1' : 'text-chart-2'}`}>
                    {selectedAnimalData.healthStatus}
                  </span></p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Drug Selection */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Drug Information</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Drug</label>
              <select
                value={selectedDrug}
                onChange={(e) => {
                  setSelectedDrug(e.target.value);
                  setFormData(prev => ({ ...prev, drugId: e.target.value }));
                }}
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="select-drug"
              >
                <option value="">Select a drug</option>
                {drugs.map(drug => (
                  <option key={drug.id} value={drug.id}>
                    {drug.name} - {drug.category}
                  </option>
                ))}
              </select>
            </div>
            
            {selectedDrugData && (
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-2" data-testid="text-selected-drug-name">
                  {selectedDrugData.name}
                </h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>Category: {selectedDrugData.category}</p>
                  <p>Manufacturer: {selectedDrugData.manufacturer}</p>
                  <p>MRL Limit: {selectedDrugData.mrlLimit} {selectedDrugData.unit}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Recommendation */}
        {showAiRecommendation && aiSuggestion && (
          <div className="bg-accent/10 border border-accent/20 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-accent-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">AI Recommendation</h3>
                <p className="text-sm text-muted-foreground">Based on animal weight and drug specifications</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-muted-foreground">Recommended Dosage:</span>
                  <p className="font-semibold text-foreground" data-testid="text-ai-dosage">
                    {aiSuggestion.recommendedDosage}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Withdrawal Period:</span>
                  <p className="font-semibold text-foreground" data-testid="text-ai-withdrawal">
                    {aiSuggestion.withdrawalPeriod} days
                  </p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Confidence:</span>
                  <p className="font-semibold text-chart-1" data-testid="text-ai-confidence">
                    {aiSuggestion.confidence}%
                  </p>
                </div>
              </div>
              
              <div>
                <span className="text-sm text-muted-foreground">Warnings:</span>
                <ul className="text-sm text-foreground mt-1 space-y-1">
                  {aiSuggestion.warnings.map((warning: string, index: number) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-chart-2 mt-0.5">•</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {aiSuggestion.alternatives.length > 0 && (
              <div className="mt-4 pt-4 border-t border-accent/20">
                <span className="text-sm text-muted-foreground">Alternative Drugs:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {aiSuggestion.alternatives.map((alt: Drug) => (
                    <span key={alt.id} className="px-2 py-1 bg-accent/20 text-accent rounded-full text-xs">
                      {alt.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Treatment Details */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Treatment Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Dosage</label>
              <input
                type="text"
                value={formData.dosage}
                onChange={(e) => handleInputChange('dosage', e.target.value)}
                placeholder="e.g., 15mg/kg"
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="input-dosage"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Route</label>
              <select
                value={formData.route}
                onChange={(e) => handleInputChange('route', e.target.value)}
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="select-route"
              >
                <option value="Intramuscular">Intramuscular</option>
                <option value="Intravenous">Intravenous</option>
                <option value="Subcutaneous">Subcutaneous</option>
                <option value="Oral">Oral</option>
                <option value="Topical">Topical</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Duration</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                placeholder="e.g., 5 days"
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="input-duration"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Frequency</label>
              <select
                value={formData.frequency}
                onChange={(e) => handleInputChange('frequency', e.target.value)}
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                data-testid="select-frequency"
              >
                <option value="Once daily">Once daily</option>
                <option value="Twice daily">Twice daily</option>
                <option value="Three times daily">Three times daily</option>
                <option value="Every 12 hours">Every 12 hours</option>
                <option value="Every 8 hours">Every 8 hours</option>
                <option value="As needed">As needed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reason and Symptoms */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Reason & Symptoms</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Reason for Treatment</label>
              <input
                type="text"
                value={formData.reason}
                onChange={(e) => handleInputChange('reason', e.target.value)}
                placeholder="e.g., Mastitis, Respiratory infection"
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="input-reason"
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-foreground">Symptoms</label>
                <button
                  type="button"
                  onClick={addSymptom}
                  className="text-sm text-primary hover:text-primary/80 transition-colors"
                  data-testid="button-add-symptom"
                >
                  + Add Symptom
                </button>
              </div>
              {formData.symptoms.map((symptom, index) => (
                <div key={index} className="flex space-x-2 mb-2">
                  <input
                    type="text"
                    value={symptom}
                    onChange={(e) => handleSymptomChange(index, e.target.value)}
                    placeholder={`Symptom ${index + 1}`}
                    className="flex-1 p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                    data-testid={`input-symptom-${index}`}
                  />
                  {formData.symptoms.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSymptom(index)}
                      className="p-3 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      data-testid={`button-remove-symptom-${index}`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Veterinarian Information */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Veterinarian Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Veterinarian Name</label>
              <input
                type="text"
                value={formData.veterinarianName}
                onChange={(e) => handleInputChange('veterinarianName', e.target.value)}
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="input-vet-name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">License Number</label>
              <input
                type="text"
                value={formData.veterinarianLicense}
                onChange={(e) => handleInputChange('veterinarianLicense', e.target.value)}
                className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent"
                required
                data-testid="input-vet-license"
              />
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Additional Notes</h3>
          <textarea
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
            placeholder="Any additional notes or observations..."
            className="w-full p-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent h-32 resize-none"
            data-testid="textarea-notes"
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4">
          <Link 
            href="/treatments"
            className="px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition-colors"
            data-testid="button-cancel"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            data-testid="button-save-treatment"
          >
            Save Treatment
          </button>
        </div>
      </form>
    </div>
  );
}
