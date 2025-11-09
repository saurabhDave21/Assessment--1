import React from 'react';

const DropdownField = ({ field, currentName, options, label, placeholder, handleSelect, openField, setOpenField }) => {
    const isDropdownOpen = openField === field;
    const displayValue = currentName || placeholder;
    const inputTextColor = currentName ? 'black' : '#6c757d';

    return (
        <div className='col' style={{ position: 'relative' }}>
            <label htmlFor={`${field}Input`}>
                {label} <span style={{ color: "red" }}>*</span>
            </label>
            <div className="input-group">
                <input
                    type="text"
                    className="form-control"
                    id={`${field}Input`}
                    readOnly
                    value={displayValue}
                    onClick={() => setOpenField(isDropdownOpen ? null : field)}
                    style={{ cursor: 'pointer', color: inputTextColor }}
                />

                <button
                    className="btn btn-outline-secondary dropdown-toggle"
                    type="button"
                    onClick={() => setOpenField(isDropdownOpen ? null : field)}
                    aria-expanded={isDropdownOpen}
                ></button>
            </div>

            {isDropdownOpen && (
                <ul className="dropdown-menu show"
                    style={{ position: 'absolute', width: '100%', top: '100%', left: '0', zIndex: 1000 }}>
                    {options.map((option, index) => (
                        <li key={index}>
                            <a
                                className={`dropdown-item ${option === currentName ? 'active' : ''}`}
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleSelect(field, option);
                                }}
                            >
                                {option}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default DropdownField;