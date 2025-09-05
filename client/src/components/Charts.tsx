import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Chart: any;
  }
}

interface ChartProps {
  id: string;
  type: 'line' | 'bar' | 'doughnut' | 'pie';
  data: any;
  options?: any;
  height?: number;
}

export function Chart({ id, type, data, options = {}, height = 300 }: ChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Load Chart.js dynamically
    const loadChart = async () => {
      if (!window.Chart) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = () => {
          createChart();
        };
        document.head.appendChild(script);
      } else {
        createChart();
      }
    };

    const createChart = () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }

      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) return;

      chartRef.current = new window.Chart(ctx, {
        type,
        data,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: options.showLegend !== false,
              position: options.legendPosition || 'top'
            }
          },
          ...options
        }
      });
    };

    loadChart();

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [id, type, data, options]);

  return (
    <div className="relative" style={{ height: `${height}px` }}>
      <canvas ref={canvasRef} id={id} data-testid={`chart-${id}`}></canvas>
    </div>
  );
}

// AMU Trend Chart Component
export function AMUTrendChart() {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'AMU Usage (kg)',
      data: [145, 132, 156, 143, 167, 156],
      borderColor: 'hsl(var(--chart-1))',
      backgroundColor: 'hsla(var(--chart-1) / 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  const options = {
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'hsl(var(--border))'
        }
      },
      x: {
        grid: {
          color: 'hsl(var(--border))'
        }
      }
    }
  };

  return <Chart id="amuTrendChart" type="line" data={data} options={options} />;
}

// Drug Category Chart Component
export function DrugCategoryChart() {
  const data = {
    labels: ['Antibiotics', 'Vaccines', 'Vitamins', 'Anti-parasitic'],
    datasets: [{
      data: [45, 25, 20, 10],
      backgroundColor: [
        'hsl(var(--chart-1))',
        'hsl(var(--chart-2))',
        'hsl(var(--chart-3))',
        'hsl(var(--chart-4))'
      ]
    }]
  };

  const options = {
    plugins: {
      legend: {
        position: 'bottom' as const
      }
    }
  };

  return <Chart id="drugCategoryChart" type="doughnut" data={data} options={options} />;
}

// Compliance Heatmap Chart Component
export function ComplianceHeatmapChart() {
  const data = {
    labels: ['Farm 1', 'Farm 2', 'Farm 3', 'Farm 4', 'Farm 5'],
    datasets: [{
      label: 'Compliance Score',
      data: [97, 94, 98, 92, 96],
      backgroundColor: [
        'hsl(var(--chart-1))',
        'hsl(var(--chart-5))',
        'hsl(var(--chart-1))',
        'hsl(var(--destructive))',
        'hsl(var(--chart-1))'
      ]
    }]
  };

  const options = {
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100
      }
    }
  };

  return <Chart id="complianceHeatmap" type="bar" data={data} options={options} />;
}

// Treatment History Chart Component
export function TreatmentHistoryChart() {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Treatments',
      data: [23, 19, 31, 25, 28, 23],
      backgroundColor: 'hsl(var(--chart-2))'
    }, {
      label: 'Vaccinations',
      data: [45, 52, 48, 61, 55, 67],
      backgroundColor: 'hsl(var(--chart-1))'
    }]
  };

  const options = {
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return <Chart id="treatmentChart" type="bar" data={data} options={options} />;
}
