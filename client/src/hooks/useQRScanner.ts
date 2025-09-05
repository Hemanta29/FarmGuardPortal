import { useState, useEffect, useRef } from 'react';

interface QRScannerHook {
  isScanning: boolean;
  result: string | null;
  error: string | null;
  startScanning: () => Promise<void>;
  stopScanning: () => void;
  videoRef: React.RefObject<HTMLVideoElement>;
}

export function useQRScanner(): QRScannerHook {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startScanning = async () => {
    try {
      setError(null);
      setResult(null);
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // Use back camera on mobile
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });

      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setIsScanning(true);
        
        // Simulate QR code detection
        simulateQRDetection();
      }
    } catch (err) {
      setError('Camera access denied or not available');
      console.error('Error accessing camera:', err);
    }
  };

  const stopScanning = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsScanning(false);
  };

  // Simulate QR code detection for demo purposes
  const simulateQRDetection = () => {
    setTimeout(() => {
      // Simulate detecting a QR code
      const mockQRData = JSON.stringify({
        id: 'COW001',
        name: 'Ganga',
        farm: 'farm001',
        type: 'Cattle',
        url: `${window.location.origin}/#/animals/COW001`
      });
      
      setResult(mockQRData);
      setIsScanning(false);
      stopScanning();
      
      // Process the scanned data
      processQRCode(mockQRData);
    }, 3000);
  };

  const processQRCode = (qrData: string) => {
    try {
      const data = JSON.parse(qrData);
      
      if (data.id && data.type) {
        // Navigate to animal details
        window.location.hash = `#/animals/${data.id}`;
        
        // Show success notification
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(
            `QR Code scanned successfully. Opening details for ${data.name || data.id}`
          );
          speechSynthesis.speak(utterance);
        }
      } else {
        setError('Invalid QR code format');
      }
    } catch (err) {
      setError('Failed to parse QR code data');
      console.error('QR parsing error:', err);
    }
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stopScanning();
    };
  }, []);

  return {
    isScanning,
    result,
    error,
    startScanning,
    stopScanning,
    videoRef
  };
}

// Generate QR code for animals
export function generateAnimalQR(animalId: string, animalName: string, farmId: string): string {
  const qrData = {
    id: animalId,
    name: animalName,
    farm: farmId,
    type: 'animal',
    url: `${window.location.origin}/#/animals/${animalId}`,
    timestamp: new Date().toISOString()
  };
  
  return JSON.stringify(qrData);
}

// QR Code display component data
export interface QRCodeData {
  text: string;
  size: number;
  level: 'L' | 'M' | 'Q' | 'H';
  includeMargin: boolean;
}

export function createQRCodeData(animalId: string, animalName: string, farmId: string): QRCodeData {
  return {
    text: generateAnimalQR(animalId, animalName, farmId),
    size: 256,
    level: 'M',
    includeMargin: true
  };
}
