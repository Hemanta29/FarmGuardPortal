import { useState, useEffect } from 'react';
import { DrugCategoryChart, ComplianceHeatmapChart } from '@/components/Charts';
import { LocalStorageManager } from '@/lib/storage';

export default function Analytics() {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    const loadAnalytics = () => {
      const analyticsData = LocalStorageManager.loadData('analytics');
      setAnalytics(analyticsData);
      setLoading(false);
    };

    loadAnalytics();
  }, []);

  if (loading || !analytics) {
    return (
      <div className="space-y-6">
        <div className="loading-skeleton h-8 w-64 rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="loading-skeleton h-32 rounded-xl"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="loading-skeleton h-96 rounded-xl"></div>
          <div className="loading-skeleton h-96 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2 font-display">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Comprehensive insights into your farm's AMU patterns and compliance</p>
        </div>
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring"
          data-testid="select-analytics-timerange"
        >
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 3 months</option>
          <option value="1y">Last year</option>
        </select>
      </div>

      {/* Analytics KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Monthly AMU</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-monthly-amu">156kg</p>
              <p className="text-xs text-chart-1 mt-1">-12% vs last month</p>
            </div>
            <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Cost Savings</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-cost-savings">₹{analytics.kpis.costSavings.toLocaleString()}</p>
              <p className="text-xs text-chart-1 mt-1">Through optimization</p>
            </div>
            <div className="w-12 h-12 bg-chart-2/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Risk Score</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-risk-score">Low</p>
              <p className="text-xs text-chart-3 mt-1">{analytics.kpis.riskScore}/100 points</p>
            </div>
            <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Efficiency</p>
              <p className="text-2xl font-bold text-foreground" data-testid="text-efficiency">{analytics.kpis.efficiency}%</p>
              <p className="text-xs text-chart-1 mt-1">Treatment success rate</p>
            </div>
            <div className="w-12 h-12 bg-chart-4/20 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-chart-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">AMU by Drug Category</h3>
          <DrugCategoryChart />
        </div>
        
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Compliance Heatmap</h3>
          <ComplianceHeatmapChart />
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">AI Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-chart-1/10 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-chart-1 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Antibiotic Usage Optimization</p>
                  <p className="text-sm text-muted-foreground">Your antibiotic usage has decreased by 12% this month while maintaining treatment efficacy. Consider this trend for future planning.</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-chart-2/10 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-chart-2 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Seasonal Treatment Pattern</p>
                  <p className="text-sm text-muted-foreground">Treatment frequency typically increases by 15% during monsoon season. Plan inventory accordingly for the upcoming season.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Recommendations</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-chart-3 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Implement Rotation Schedule</p>
                  <p className="text-sm text-muted-foreground">Rotate drug classes to prevent resistance</p>
                </div>
              </div>
              <span className="text-xs bg-chart-3/20 text-chart-3 px-2 py-1 rounded-full">High Priority</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-chart-4 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">2</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Optimize Withdrawal Periods</p>
                  <p className="text-sm text-muted-foreground">Review and adjust based on latest guidelines</p>
                </div>
              </div>
              <span className="text-xs bg-chart-4/20 text-chart-4 px-2 py-1 rounded-full">Medium Priority</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-chart-5 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">3</span>
                </div>
                <div>
                  <p className="font-medium text-foreground">Staff Training Update</p>
                  <p className="text-sm text-muted-foreground">Schedule refresher training on new protocols</p>
                </div>
              </div>
              <span className="text-xs bg-chart-5/20 text-chart-5 px-2 py-1 rounded-full">Low Priority</span>
            </div>
          </div>
        </div>
      </div>

      {/* Export and Actions */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground font-display">Export Data</h3>
            <p className="text-muted-foreground">Download your analytics data for further analysis</p>
          </div>
          <div className="flex space-x-4">
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-testid="button-export-pdf">
              <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export PDF
            </button>
            <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors" data-testid="button-export-csv">
              <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
