import styles from "./button.module.css"

interface SimplerButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export function SimplerButton({ children, onClick, disabled }: SimplerButtonProps) {
  return (
    <button 
        className={styles.container} 
        onClick={onClick} 
        disabled={disabled}
    >
      <a href="#" className={`${styles.button} ${styles["type--C"]}`}>
        <div className={styles.button__line}></div>
        <div className={styles.button__line}></div>
        <span className={styles.button__text}>kjngjhewjgbjwbghj</span>
        <div className={styles.button__drow1}></div>
        <div className={styles.button__drow2}></div>
      </a>
      {children}
      
    </button>
  );
}





