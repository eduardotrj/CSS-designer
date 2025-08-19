import React, { useState } from 'react';


const CodeBox: React.FC = () => {
	const [code, setCode] = useState('');
	return (
		<textarea
			value={code}
			onChange={e => setCode(e.target.value)}
			style={{
				width: '100%',
				height: '200px',
				fontFamily: 'monospace',
				fontSize: '16px',
				padding: '12px',
				borderRadius: '8px',
				border: '1px solid #ccc',
				background: '#f9f9f9',
                position: 'relative',
				resize: 'vertical',
				boxSizing: 'border-box',
			}}
			placeholder="Your CSS code will appear here..."
		/>
	);
}


export default CodeBox;