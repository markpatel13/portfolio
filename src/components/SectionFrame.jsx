import React from 'react';

/**
 * SectionFrame wraps each page section with a blue double-border (rounded rectangle)
 * effect — an outer border and an inner border with a gap between them,
 * matching the reference image the user provided.
 */
const SectionFrame = ({ children }) => {
  return (
    <div className="section-frame-outer">
      <div className="section-frame-inner">
        {children}
      </div>
    </div>
  );
};

export default SectionFrame;
