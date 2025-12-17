import { forwardRef, type ReactNode } from "react";
import type { InputHTMLAttributes } from "react";
import { Input } from "@/shared/ui/Input";
import styles from "./ClearableInput.module.css";

export interface ClearableInputProps extends InputHTMLAttributes<HTMLInputElement> {
  handleClear: () => void;
  rightIcon?: ReactNode;
}

export const ClearableInput = forwardRef<HTMLInputElement, ClearableInputProps>(
  ({ handleClear, rightIcon, ...props }, ref) => {
    return (
      <>
        <Input ref={ref} {...props} style={{ paddingRight: rightIcon ? 70 : 40, width: "100%" }} />
        {!!props.value && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
            tabIndex={-1}
            style={{ right: rightIcon ? 36 : 10 }}
          >
            X
          </button>
        )}
        {rightIcon}
      </>
    );
  }
);

ClearableInput.displayName = "ClearableInput";
