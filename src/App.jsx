
import { useMemo } from "react";

import Questionnaire from "./components/Questionnaire";
import { QuestionnaireApi }
  from "./services/QuestionnaireApi";

import "./Questionnaire.css";

function App() {
  const api = useMemo(
    () => new QuestionnaireApi(),
    []
  );

  return (
    <Questionnaire api={api} />
  );
}

export default App;
