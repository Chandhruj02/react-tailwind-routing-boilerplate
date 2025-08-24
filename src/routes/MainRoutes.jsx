import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

import App from '../App';
import ErrorPage from '../pages/ErrorPage';

const LandingPage = React.lazy(() => import('../pages/LandingPage'));

const MainRoutes = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: (
        <LandingPage />
        ),
      },
    ],
  },
]);

export default MainRoutes;