// Add import at top of file
import RegistrationWizard from '../pages/RegistrationWizard';
import { createBrowserRouter } from 'react-router-dom';

// In your createBrowserRouter array payload configuration block, append the link:
export const router = createBrowserRouter([
  { path: '/register', element: <RegistrationWizard /> }, // Added the wizard route
  // ... rest of your existing configuration setup remains exactly identical
]);
