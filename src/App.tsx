import { useState } from 'react'
import './App.css'
import Whiteboard from './Whiteboard'
import SideMenu from './SideMenu'

function App() {
  const [mode, setMode] = useState<'create' | 'edit'>('create');

  return (
    <>
      <h1>CSS Designer</h1>
      <div>
        <SideMenu
          mode={mode}
          onCreateBox={() => setMode('create')}
          onEditBox={() => setMode('edit')}
          onGenerateCSS={() => {}}
        />
        <Whiteboard mode={mode} />
      </div>
    </>
  );
}

export default App
