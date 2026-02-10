import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AnimatedRoutes from './components/AnimatedRoutes';
import ScrollToTop from './components/ScrollToTop';

import AnnouncementBanner from './components/AnnouncementBanner';

function App() {
    return (
        <Router>
            <AnnouncementBanner />
            <ScrollToTop />
            <AnimatedRoutes />
        </Router>
    );
}

export default App;
