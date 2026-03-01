import { red } from "@mui/material/colors";
import styles from "./AppIcon.module.css";


interface AppIconProps{
  imagePath?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}

export function AppIcon({disabled, imagePath, children, onClick}: AppIconProps){
  //react/ts

  return (  
    //HTML
    <button
     onClick={onClick} 
     disabled={disabled}
     style={{backgroundColor: "transparent", border: "none", justifyContent: "center", display: "flex"}}
    >
      <img 
        src={imagePath}
        style={
          {width: "60%"}
        }
      >
      </img>
      {children}
    </button>
  );

}