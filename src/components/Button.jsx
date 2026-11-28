//old button code
// import React from 'react'

// const Button = ({text,className,id}) => {
//     return (
//         <a className={`${className ?? ''} cta-wrapper`}>
//             <div className="cta-button group">
//                 <div className="bg-circle">
//                     <p className='text'>{text}</p>
//                     <div className="arrow-wrapper">
//                         <img src="/images/arrow-down.svg" alt="arrow" />
//                     </div>
//                 </div>
//             </div>
//         </a>
//     )
// }

// export default Button
import React from "react";

const Button = ({ text, className = "", id, href }) => {
  const handleClick = (e) => {
    e.preventDefault();
    const targetId = href || 'work';
    const target = document.getElementById(targetId);

    if (target) {
      const offset = window.innerHeight * 0.15;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <a
      onClick={handleClick}
      id={id}
      className={`cta-wrapper ${className}`}
      href={`#${href || 'work'}`}
    >
      <div className="cta-button">
        <span className="text">{text}</span>
      </div>
    </a>
  );
};

export default Button;
