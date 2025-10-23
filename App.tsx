
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ProjectOverview from './pages/ProjectOverview';
import MyResearch from './pages/MyResearch';
import LocalStudy from './pages/LocalStudy';
import Experiments from './pages/Experiments';
import Learning from './pages/Learning';
import Conclusion from './pages/Conclusion';
import Sources from './pages/Sources';
import PageTransition from './components/PageTransition';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PageTransition><ProjectOverview /></PageTransition>} />
          <Route path="/research" element={<PageTransition><MyResearch /></PageTransition>} />
          <Route path="/local-study" element={<PageTransition><LocalStudy /></PageTransition>} />
          <Route path="/experiments" element={<PageTransition><Experiments /></PageTransition>} />
          <Route path="/learning" element={<PageTransition><Learning /></PageTransition>} />
          <Route path="/conclusion" element={<PageTransition><Conclusion /></PageTransition>} />
          <Route path="/sources" element={<PageTransition><Sources /></PageTransition>} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
