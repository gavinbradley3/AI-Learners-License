import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import { resetProgressCopy } from "../data/copy";
import styles from "./ResetProgressControl.module.css";

export interface ResetProgressControlProps {
  onReset: () => void;
}

export function ResetProgressControl({ onReset }: ResetProgressControlProps) {
  const [confirming, setConfirming] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Focus lands on the safe choice; Escape backs out.
  useEffect(() => {
    if (!confirming) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConfirming(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirming]);

  return (
    <div className={styles.wrap}>
      <Button
        ref={triggerRef}
        variant="ghost"
        aria-expanded={confirming}
        onClick={() => setConfirming((c) => !c)}
      >
        {/* "Reset progress" on wide headers, "Reset" plus hidden text on phones. */}
        <span>
          Reset<span className={styles.long}> progress</span>
        </span>
      </Button>
      {confirming && (
        <div className={styles.confirmRow} role="alertdialog" aria-label={resetProgressCopy.confirmLabel}>
          <span>{resetProgressCopy.confirmMessage}</span>
          <Button
            variant="secondary"
            onClick={() => {
              setConfirming(false);
              onReset();
            }}
          >
            {resetProgressCopy.confirmLabel}
          </Button>
          <Button
            ref={cancelRef}
            variant="ghost"
            onClick={() => {
              setConfirming(false);
              triggerRef.current?.focus();
            }}
          >
            {resetProgressCopy.cancelLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
