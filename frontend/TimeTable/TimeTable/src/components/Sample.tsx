import React from 'react';
import '../styles/Sample.css';

interface SampleProps {
  // Add your props here
}

const Sample: React.FC<SampleProps> = () => {
  return (
    <div className="sample-container">
      <h2>Sample Component</h2>
      {/* Add your component content here */}
    </div>
  );
};

export default Sample;