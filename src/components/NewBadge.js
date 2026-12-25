import React from 'react';
import './NewBadge.css';

const NewBadge = ({ text = 'New Added' }) => {
  return <span className="custom-new-badge">{text}</span>;
};

export default NewBadge;
