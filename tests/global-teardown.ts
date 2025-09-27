import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  console.log('🧹 Starting global teardown...');
  
  // Clean up any temporary files or resources
  // Add any cleanup logic here if needed
  
  console.log('✅ Global teardown completed');
}

export default globalTeardown;
