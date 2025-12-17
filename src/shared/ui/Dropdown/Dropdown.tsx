import { useState, useRef } from "react";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useDismiss,
  useRole,
  useInteractions,
  FloatingPortal,
  size,
} from "@floating-ui/react";
import clsx from "clsx";
import styles from "./Dropdown.module.css";

export interface DropdownOption {
  value: string | number;
  label: string;

  [key: string]: unknown;
}

export interface DropdownProps<T extends DropdownOption = DropdownOption> {
  options: T[];
  onSelect: (item: T | null) => void;
  renderOption?: (option: T) => React.ReactNode;
  noOptionsText?: string;
  children?: React.ReactNode;
  externallyOpened?: boolean;
  setExternallyOpened?: (opened: boolean) => void;
  className?: string;
}

export const Dropdown = <T extends DropdownOption = DropdownOption>({
  options,
  onSelect,
  renderOption,
  noOptionsText = "No options found",
  children,
  externallyOpened,
  setExternallyOpened,
  className,
}: DropdownProps<T>) => {
  const [internallyOpened, setInternallyOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const handleOpenedState = (opened: boolean) => {
    if (setExternallyOpened) {
      setExternallyOpened(opened);
    } else {
      setInternallyOpened(opened);
    }
  };
  const isOpened = setExternallyOpened ? externallyOpened : internallyOpened;

  const optionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpened,
    onOpenChange: handleOpenedState,
    placement: "bottom-start",
    strategy: "fixed",
    middleware: [
      offset(4),
      flip(),
      shift({ padding: 8 }),
      size({
        apply({ rects, elements }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
          });
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const dismiss = useDismiss(context, {
    escapeKey: true,
    outsidePress: true,
  });
  const role = useRole(context, { role: "listbox" });

  const { getReferenceProps, getFloatingProps } = useInteractions([dismiss, role]);

  const { setReference, setFloating } = refs;

  const handleOptionClick = (item: T) => {
    handleOpenedState(false);
    setActiveIndex(-1);
    onSelect(item);
  };

  const toggleDropdown = () => {
    handleOpenedState(!isOpened);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex(prev => {
          const newIndex = prev < options.length - 1 ? prev + 1 : prev;
          setTimeout(() => {
            optionRefs.current[newIndex]?.scrollIntoView({
              block: "nearest",
              behavior: "smooth",
            });
          }, 0);
          return newIndex;
        });
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex(prev => {
          const newIndex = prev > 0 ? prev - 1 : -1;
          setTimeout(() => {
            if (newIndex >= 0) {
              optionRefs.current[newIndex]?.scrollIntoView({
                block: "nearest",
                behavior: "smooth",
              });
            }
          }, 0);
          return newIndex;
        });
        break;
      case "Enter":
        if (isOpened && activeIndex >= 0) {
          handleOptionClick(options[activeIndex]);
        } else if (isOpened) {
          handleOpenedState(false);
          setActiveIndex(-1);
        }
        break;
      case "Escape":
        e.preventDefault();
        handleOpenedState(false);
        setActiveIndex(-1);
        break;
    }
  };

  return (
    <>
      <div
        className={clsx(styles.dropdownBox, className)}
        ref={setReference}
        {...getReferenceProps()}
      >
        <div
          onClick={toggleDropdown}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          className={styles.trigger}
        >
          {children}
        </div>
      </div>
      {isOpened && (
        <FloatingPortal>
          <div
            ref={setFloating}
            style={floatingStyles}
            className={styles.dropdown}
            {...getFloatingProps()}
          >
            {options.length === 0 ? (
              <div className={styles.emptyContent}>{noOptionsText}</div>
            ) : (
              <div className={styles.optionList} role="listbox">
                {options.map((item, index) => (
                  <div
                    key={`${item.value}`}
                    ref={el => {
                      optionRefs.current[index] = el;
                    }}
                    className={clsx(styles.option, index === activeIndex && styles.optionActive)}
                    onClick={() => handleOptionClick(item)}
                    onMouseEnter={() => setActiveIndex(index)}
                    role="option"
                    aria-selected={index === activeIndex}
                  >
                    {renderOption ? (
                      renderOption(item)
                    ) : (
                      <div className={styles.optionContent}>
                        <span className={styles.optionName}>{item.label}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </FloatingPortal>
      )}
    </>
  );
};
