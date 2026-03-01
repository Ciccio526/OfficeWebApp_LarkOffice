import { SimplePage } from "./frontend/pages/frontpage";
import styles from "./frontend/pages/frontpage.module.css";

function App() {
  return (
    <div className={styles.myBackgroundElement}>
      <SimplePage />
    </div>
  );
}

export default App;
