import { useMemo } from "react";

import Questionnaire from "./components/Questionnaire";
import { QuestionnaireApi }
  from "./services/QuestionnaireApi";

import "./Questionnaire.css";

function App() {

  // Create a single instance of the API to be used throughout the app
  const api = useMemo(
    () => new QuestionnaireApi(),
    []
  );

  return (
    <Questionnaire api={api} />
  );
}

export default App;
