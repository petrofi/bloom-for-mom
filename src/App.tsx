import React, { useState, useEffect } from 'react';
import BuilderPage from './routes/BuilderPage';
import SurprisePage from './routes/SurprisePage';

/* ─── App: Simple pathname-based routing (no React Router needed) ─── */

type Route = 'builder' | 'surprise';

function getRoute(): Route {
  const path = window.location.pathname;
  if (path.includes('/surprise')) return 'surprise';
  return 'builder';
}

const App: React.FC = () => {
  const [route, setRoute] = useState<Route>(getRoute);

  useEffect(() => {
    const handlePopState = () => setRoute(getRoute());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  switch (route) {
    case 'surprise':
      return <SurprisePage />;
    default:
      return <BuilderPage />;
  }
};

export default App;
