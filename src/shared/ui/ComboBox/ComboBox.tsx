import { useState, useRef } from "react";
import clsx from "clsx";
import { ClearableInput } from "@/shared/ui/ClearableInput/ClearableInput.tsx";
import { ChevronDownIcon } from "@/shared/ui/icons/ChevronDownIcon.tsx";
import { Dropdown } from "@/shared/ui/Dropdown";
import type { DropdownOption } from "@/shared/ui/Dropdown/Dropdown.tsx";
import styles from "./ComboBox.module.css";

interface ComboBoxProps<T> {
  options: T[];
  value?: string;
  onChange: (value: string) => void;
  onSelect: (item: T | null) => void;
  placeholder?: string;
  disabled?: boolean;
  renderOption?: (option: T) => React.ReactNode;
  noOptionsText?: string;
}

export const ComboBox = <T extends DropdownOption = DropdownOption>({
  options,
  value,
  onChange,
  onSelect,
  placeholder,
  disabled = false,
  renderOption,
  noOptionsText,
}: ComboBoxProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  const toggleDropdown = () => {
    setIsOpen(prev => !prev);
  };

  const handleArrowIconClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    toggleDropdown();
    if (!isOpen) {
      inputRef.current?.focus();
    }
  };

  const handleFocusOnSelect = (item: T | null) => {
    onSelect(item);
    inputRef.current?.focus();
  };

  return (
    <Dropdown
      options={options}
      onSelect={handleFocusOnSelect}
      externallyOpened={isOpen}
      setExternallyOpened={setIsOpen}
      noOptionsText={noOptionsText}
      renderOption={renderOption}
    >
      <ClearableInput
        onChange={handleInputChange}
        disabled={disabled}
        placeholder={placeholder}
        value={value}
        type="text"
        handleClear={handleClear}
        autoComplete="off"
        ref={inputRef}
        rightIcon={
          <span
            className={clsx(styles.expandIcon, isOpen && styles.open)}
            onClick={handleArrowIconClick}
            style={{ cursor: disabled ? "not-allowed" : "pointer" }}
          >
            <ChevronDownIcon />
          </span>
        }
      />
    </Dropdown>
  );
};
