import { useState } from "react";
import { GoChevronDown } from "react-icons/go";
import Panel from "./Panel";

function Dropdown({ options, onSelect, value }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen((currentIsOpen) => !currentIsOpen);
  };

  const handleOptionClick = (option) => {
    console.log(option);
    setIsOpen(false);
    onSelect(option);
    // onChange(option);
  };

  const renderedOptions = options.map((option) => {
    return (
      <div
        className="hover:bg-sky-100 rounded cursor-pointer p-1"
        onClick={() => {
          handleOptionClick(option);
        }}
        key={option.value}
      >
        {option.label}
      </div>
    );
  });

  const content = value ? value.label : "Select...";

  return (
    <div className="w-48 relative">
      <Panel
        className="flex justify-between items-center p-3 shadow bg-white w-full border rounded cursor-pointer"
        onClick={handleClick}
      >
        {content}
        <GoChevronDown />
      </Panel>
      {isOpen && (
        <Panel className="absolute top-full border rounded p-3 shadow bg-white w-full">
          {renderedOptions}
        </Panel>
      )}
    </div>
  );
}

export default Dropdown;
