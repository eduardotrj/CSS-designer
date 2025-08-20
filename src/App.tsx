import { useState } from 'react'
import './App.css'
import Whiteboard from './Whiteboard'
import SideMenu from './SideMenu'
import CodeBox from './CodeBox'

function App() {
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [boxes, setBoxes] = useState<Box[]>([]);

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
        <div style={{ marginLeft: '120px' }}>
          <Whiteboard mode={mode} boxes={boxes} setBoxes={setBoxes} />
          <CodeBox boxes={boxes} />
        </div>
      </div>
    </>
  );
}

export default App
