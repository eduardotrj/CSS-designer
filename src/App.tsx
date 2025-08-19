import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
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
