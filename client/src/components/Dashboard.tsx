import { AMUTrendChart } from './Charts';
import { Link } from 'wouter';

interface KPICardProps {
  title: string;
  value: string | number;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
  iconColor: string;
}

function KPICard({ title, value, change, changeType, icon, iconColor }: KPICardProps) {
  const changeColorClass = {
    positive: 'text-chart-1',
    negative: 'text-destructive',
    neutral: 'text-muted-foreground'
  }[changeType];

  return (
    <div className="metric-card p-6 rounded-xl hover-lift" data-testid={`kpi-card-${title.toLowerCase().replace(' ', '-')}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-foreground" data-testid={`text-${title.toLowerCase().replace(' ', '-')}-value`}>
            {value}
          </p>
          <p className={`text-xs mt-1 ${changeColorClass}`} data-testid={`text-${title.toLowerCase().replace(' ', '-')}-change`}>
            {change}
          </p>
        </div>
        <div className={`w-12 h-12 ${iconColor} rounded-lg flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

interface RecentTreatmentProps {
  id: string;
  name: string;
  description: string;
  status: 'healthy' | 'warning' | 'critical';
  iconColor: string;
  icon: React.ReactNode;
}

function RecentTreatment({ id, name, description, status, iconColor, icon }: RecentTreatmentProps) {
  return (
    <div className="flex items-center space-x-3 p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
      <div className={`w-10 h-10 ${iconColor} rounded-lg flex items-center justify-center`}>
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-medium text-foreground" data-testid={`text-${id}-name`}>{name}</p>
        <p className="text-sm text-muted-foreground" data-testid={`text-${id}-description`}>{description}</p>
      </div>
      <span className={`status-indicator status-${status}`} data-testid={`status-${id}`}></span>
    </div>
  );
}

export default function Dashboard() {
  const kpis = [
    {
      title: 'Total Animals',
      value: 387,
      change: '+12 this month',
      changeType: 'positive' as const,
      icon: (
        <svg className="w-6 h-6 text-chart-1" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
        </svg>
      ),
      iconColor: 'bg-chart-1/20'
    },
    {
      title: 'Active Treatments',
      value: 23,
      change: '-3 from last week',
      changeType: 'positive' as const,
      icon: (
        <svg className="w-6 h-6 text-chart-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      iconColor: 'bg-chart-2/20'
    },
    {
      title: 'Compliance Rate',
      value: '97.8%',
      change: '+2.3% improvement',
      changeType: 'positive' as const,
      icon: (
        <svg className="w-6 h-6 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      iconColor: 'bg-chart-1/20'
    },
    {
      title: 'Pending Alerts',
      value: 5,
      change: 'Requires attention',
      changeType: 'negative' as const,
      icon: (
        <svg className="w-6 h-6 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      ),
      iconColor: 'bg-destructive/20'
    }
  ];

  const recentTreatments = [
    {
      id: 'cow001',
      name: 'Ganga - Holstein #001',
      description: 'Amoxicillin treatment completed',
      status: 'healthy' as const,
      iconColor: 'bg-chart-1',
      icon: (
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
        </svg>
      )
    },
    {
      id: 'goat025',
      name: 'Rama - Jersey #045',
      description: 'Ongoing treatment - Day 3/7',
      status: 'warning' as const,
      iconColor: 'bg-chart-2',
      icon: (
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
        </svg>
      )
    },
    {
      id: 'cow067',
      name: 'Lakshmi - Holstein #067',
      description: 'Scheduled for vaccination',
      status: 'healthy' as const,
      iconColor: 'bg-chart-3',
      icon: (
        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
        </svg>
      )
    }
  ];

  const quickActions = [
    {
      title: 'Add Animal',
      href: '/animals',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
      color: 'bg-primary/10 hover:bg-primary/20 text-primary'
    },
    {
      title: 'Record Treatment',
      href: '/add-treatment',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: 'bg-chart-2/10 hover:bg-chart-2/20 text-chart-2'
    },
    {
      title: 'Scan QR Code',
      href: '/qr-scanner',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      ),
      color: 'bg-chart-3/10 hover:bg-chart-3/20 text-chart-3'
    },
    {
      title: 'View Reports',
      href: '/analytics',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: 'bg-chart-4/10 hover:bg-chart-4/20 text-chart-4'
    }
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AMU Trend Chart */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground font-display">AMU Trends</h3>
            <select className="text-sm border border-border rounded-lg px-3 py-1 bg-background" data-testid="select-amu-timerange">
              <option>Last 30 days</option>
              <option>Last 3 months</option>
              <option>Last year</option>
            </select>
          </div>
          <AMUTrendChart />
        </div>

        {/* Recent Treatments */}
        <div className="bg-card rounded-xl p-6 border border-border hover-lift">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground font-display">Recent Treatments</h3>
            <Link href="/treatments" className="text-sm text-primary hover:text-primary/80 font-medium transition-colors" data-testid="link-view-all-treatments">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentTreatments.map((treatment) => (
              <RecentTreatment key={treatment.id} {...treatment} />
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.title}
              href={action.href}
              className={`flex items-center space-x-3 p-4 rounded-lg transition-all hover-lift ${action.color}`}
              data-testid={`button-${action.title.toLowerCase().replace(' ', '-')}`}
            >
              {action.icon}
              <span className="font-medium">{action.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
