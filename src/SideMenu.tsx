import React from 'react';

interface SideMenuProps {
  mode: 'create' | 'edit';
  onCreateBox: () => void;
  onEditBox: () => void;
  onGenerateCSS: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ mode, onCreateBox, onEditBox, onGenerateCSS }) => {
  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        width: 120,
        background: '#222',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 32,
        zIndex: 100,
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
      }}
    >
      <button
        style={{
          ...buttonStyle,
          background: mode === 'create' ? '#fff' : '#ddd',
        }}
        onClick={onCreateBox}
      >
        Create box
      </button>
      <button
        style={{
          ...buttonStyle,
          background: mode === 'edit' ? '#fff' : '#ddd',
        }}
        onClick={onEditBox}
      >
        Edit box
      </button>
      <button style={buttonStyle} onClick={onGenerateCSS}>Generate CSS</button>
    </div>
  );
};

const buttonStyle: React.CSSProperties = {
  width: '90%',
  margin: '10px 0',
  padding: '10px',
  fontSize: '16px',
  borderRadius: '6px',
  border: 'none',
  background: '#fff',
  color: '#222',
  cursor: 'pointer',
  fontWeight: 'bold',
  boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
};

export default SideMenu;
