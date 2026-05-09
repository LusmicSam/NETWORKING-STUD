import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ModuleRenderer } from './components/ModuleRenderer';
import { MODULES } from './data/modules';
import { Award } from 'lucide-react';

function App() {
  const [activeModuleId, setActiveModuleId] = useState(MODULES[0].id);

  const activeModule = MODULES.find(m => m.id === activeModuleId);

  return (
    <Layout
      activeModuleId={activeModuleId}
      setActiveModuleId={setActiveModuleId}
      modules={MODULES}
    >
      <ModuleRenderer module={activeModule || MODULES[0]} />
    </Layout>
  );
}

export default App;
