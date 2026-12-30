import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'com.guru.designer',
  appName: 'GURU',
  webDir: 'dist',
  server: { androidScheme: 'https' },
  plugins: { StatusBar: { style: 'DARK', backgroundColor: '#7c3aed' } },
};
export default config;
