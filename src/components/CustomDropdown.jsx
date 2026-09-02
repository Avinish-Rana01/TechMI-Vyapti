import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import './CustomDropdown.css';

export default function CustomDropdown({
  id,
  value,
  onChange,
  options,
  placeholder = '-- Select --',
  disabled = false,
  className = ''
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(optionValue) {
    onChange({ target: { value: optionValue } });
    setIsOpen(false);
  }

  return (
    <div 
      className={`custom-dropdown-container ${disabled ? 'disabled' : ''} ${className}`} 
      ref={dropdownRef}
      id={id}
    >
      <div 
        className={`custom-dropdown-trigger ${isOpen ? 'open' : ''} ${!value ? 'placeholder' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className="custom-dropdown-text">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown size={16} className="custom-dropdown-icon" />
      </div>

      {isOpen && !disabled && (
        <div className="custom-dropdown-menu">
          {/* Always provide a way to clear/unselect if needed, matching default select behavior */}
          <div 
            className={`custom-dropdown-item ${!value ? 'selected' : ''}`}
            onClick={() => handleSelect('')}
          >
            <span>{placeholder}</span>
            {!value && <Check size={14} className="custom-dropdown-check" />}
          </div>
          
          {options.map((opt) => (
            <div 
              key={opt.value} 
              className={`custom-dropdown-item ${value === opt.value ? 'selected' : ''}`}
              onClick={() => handleSelect(opt.value)}
            >
              <span>{opt.label}</span>
              {value === opt.value && <Check size={14} className="custom-dropdown-check" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
