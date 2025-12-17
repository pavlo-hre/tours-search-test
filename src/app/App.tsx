import { DestinationForm } from "@/features/destination";
import { SearchResults } from "@/features/tours/ui/SearchResults/SearchResults";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.container}>
      <DestinationForm />
      <SearchResults />
    </div>
  );
}

export default App;
