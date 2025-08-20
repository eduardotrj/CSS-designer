import React, { useState } from 'react';


interface Box {
	id: number;
	x: number;
	y: number;
	width: number;
	height: number;
	label: number;
}

const CodeBox: React.FC<{ boxes: Box[] }> = ({ boxes }) => {
	// Determine flex alignment based on box positions
	let justify = 'flex-start';
	if (boxes.length > 1) {
		const ys = boxes.map(b => b.y);
		const allSameY = ys.every(y => y === ys[0]);
		if (allSameY) {
			// If all boxes are aligned horizontally, check their x positions
			const xs = boxes.map(b => b.x);
			const minX = Math.min(...xs);
			const maxX = Math.max(...xs);
			// If all boxes are at left
			if (xs.every(x => x === minX)) justify = 'flex-start';
			// If all boxes are at right
			else if (xs.every(x => x === maxX)) justify = 'flex-end';
			// If all boxes are centered
			else justify = 'center';
		}
	}
	const code = `.flex-container {\n  display: flex;\n  justify-content: ${justify};\n}\n.flex-container > div {\n  /* Add box styles here */\n}`;
	return (
		<textarea
			value={code}
			readOnly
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