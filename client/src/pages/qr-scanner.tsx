import { useState } from 'react';
import { useQRScanner } from '@/hooks/useQRScanner';
import { Link } from 'wouter';

export default function QRScanner() {
  const { isScanning, result, error, startScanning, stopScanning, videoRef } = useQRScanner();
  const [recentScans, setRecentScans] = useState([
    { id: 'COW001', name: 'Ganga', time: '2 min ago' },
    { id: 'GOT025', name: 'Rama', time: '15 min ago' },
    { id: 'COW067', name: 'Lakshmi', time: '1 hour ago' }
  ]);

  const handleStartScanning = async () => {
    try {
      await startScanning();
    } catch (err) {
      console.error('Failed to start scanning:', err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 font-display">QR Code Scanner</h2>
        <p className="text-muted-foreground mb-8">Scan animal QR codes for quick access to records</p>
      </div>
      
      <div className="bg-card rounded-xl p-8 border border-border hover-lift mb-6">
        <div className="text-center">
          {/* Camera Preview */}
          <div className="w-full max-w-md mx-auto mb-6 relative">
            <div className="aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
              {isScanning ? (
                <video 
                  ref={videoRef} 
                  className="w-full h-full object-cover"
                  autoPlay 
                  playsInline 
                  muted
                  data-testid="video-qr-scanner"
                />
              ) : (
                <div className="text-center">
                  <svg className="w-16 h-16 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-muted-foreground">Camera feed will appear here</p>
                </div>
              )}
            </div>
            
            {/* Scanning Overlay */}
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-48 border-2 border-primary rounded-lg relative">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary"></div>
                  <div className="absolute inset-x-0 top-1/2 h-0.5 bg-primary animate-pulse"></div>
                </div>
              </div>
            )}
          </div>
          
          {/* Control Buttons */}
          <div className="flex justify-center space-x-4 mb-6">
            {!isScanning ? (
              <button 
                onClick={handleStartScanning}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
                data-testid="button-start-camera"
              >
                <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                </svg>
                Start Camera
              </button>
            ) : (
              <button 
                onClick={stopScanning}
                className="bg-destructive text-destructive-foreground px-6 py-3 rounded-lg hover:bg-destructive/90 transition-colors"
                data-testid="button-stop-camera"
              >
                <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                </svg>
                Stop Scanning
              </button>
            )}
            
            <button className="bg-secondary text-secondary-foreground px-6 py-3 rounded-lg hover:bg-secondary/90 transition-colors" data-testid="button-manual-entry">
              <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Manual Entry
            </button>
          </div>
          
          {/* Status Messages */}
          {error && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg mb-6">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-destructive" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.268 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-destructive" data-testid="text-scanner-error">{error}</p>
              </div>
            </div>
          )}
          
          {result && (
            <div className="p-4 bg-chart-1/10 border border-chart-1/20 rounded-lg mb-6">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-chart-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-chart-1" data-testid="text-scanner-result">QR Code scanned successfully!</p>
              </div>
            </div>
          )}
          
          {isScanning && (
            <div className="p-4 bg-chart-2/10 border border-chart-2/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-chart-2 rounded-full animate-pulse"></div>
                <p className="text-chart-2" data-testid="text-scanning-status">Scanning for QR codes...</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Recent Scans */}
      <div className="bg-card rounded-xl p-6 border border-border hover-lift">
        <h3 className="text-lg font-semibold text-foreground mb-4 font-display">Recently Scanned</h3>
        <div className="space-y-3">
          {recentScans.map((scan, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors">
              <Link href={`/animals/${scan.id}`} className="flex items-center space-x-3 flex-1" data-testid={`link-recent-scan-${scan.id}`}>
                <div className="w-10 h-10 bg-chart-1 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground" data-testid={`text-scan-${scan.id}-name`}>
                    {scan.name} - {scan.id}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`text-scan-${scan.id}-time`}>
                    {scan.time}
                  </p>
                </div>
              </Link>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid={`button-rescan-${scan.id}`}>
                <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>
          ))}
        </div>
        
        {recentScans.length === 0 && (
          <div className="text-center py-8">
            <svg className="w-12 h-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
            </svg>
            <p className="text-muted-foreground">No QR codes scanned yet</p>
            <p className="text-sm text-muted-foreground mt-1">Start scanning to see your history here</p>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-6 bg-accent/10 border border-accent/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <svg className="w-6 h-6 text-accent mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Scanning Tips</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Hold the camera steady and ensure good lighting</li>
              <li>• Position the QR code within the scanning frame</li>
              <li>• Keep the QR code flat and unobstructed</li>
              <li>• For best results, scan from 6-12 inches away</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
