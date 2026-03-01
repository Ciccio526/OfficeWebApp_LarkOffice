import styles from "./ApplicationWindow.module.css";
import programWindow from "../../../../asset/programWindow.png";

interface ApplicationWindowProps {
  component: React.ReactNode | null;
  onClose?: () => void;
}

export function ApplicationWindow({ component, onClose }: ApplicationWindowProps) {
  
  if (!component) return null;

  return (
    <div //Border
      style={{
        border: "none",
        position: "relative",
        padding: 110,
        height: "100%",       // make full height
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column", // allows inner content to grow
      }}
    >
      
     <img
        src={programWindow}
        style={{
          position: "absolute",
          inset: 0,
          width: "95%",
          height: "93%",
          objectFit: "fill", // or "fill" if you want exact stretching
          zIndex: 0,
          margin: 15,
        }}
      />
      {/* Close button */}
      <button
        onClick={onClose}
        style={{ position: "absolute", top: 40, right: 140, zIndex: "5", background: "none", border: "none", padding: 0, cursor: "pointer" }}
        
      >
        <img src={("../../../../asset/programX.png")} style={{ width: 50, height: 50 }}/>
      </button>

      {/* Inner content */}
      <div style={{ flex: 1, overflow: "auto", zIndex: "1"}}>
        {component}
      </div>
    </div>
  );
}