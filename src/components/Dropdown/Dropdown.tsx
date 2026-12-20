import React, { useId, useState } from 'react';
import './Dropdown.scss';
export default function Dropdown({title, children}: {title: string; children: React.ReactNode}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div className="mb-4 dropdown">
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="w-full text-left dropdown-title border-b flex justify-between items-center">
      <span>{title}</span><span aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    <div id={id} hidden={!open}><div className="dropdown-content">{children}</div></div>
  </div>;
}
