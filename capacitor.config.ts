import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nonroot.autocrypt',
  appName: 'NonRoot AutoAccept',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
