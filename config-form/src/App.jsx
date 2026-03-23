import { useState } from "react";
import GenericFormFunction from "./components/GenericFormFunction.jsx";
import GenericFormClass from "./components/GenericFormClass.jsx";

export default function App() {
  const [mode, setMode] = useState("hooks");
  const [validationMode, setValidationMode] = useState("custom");
  const [validationTrigger, setValidationTrigger] = useState("onChange");

  return (
    <div>
      <h1>Config-Driven Generic Form System</h1>

      <div>
        <button type="button" onClick={() => setMode("hooks")}>
          Functional Component
        </button>
        <button type="button" onClick={() => setMode("class")}>
          Class Component
        </button>
      </div>

      <div>
        <label htmlFor="validationMode">Validation Mode: </label>
        <select
          id="validationMode"
          value={validationMode}
          onChange={(e) => setValidationMode(e.target.value)}
        >
          <option value="custom">Custom validation</option>
          <option value="zod">Zod validation</option>
        </select>
      </div>

      <div>
        <label htmlFor="validationTrigger">Validation Trigger: </label>
        <select
          id="validationTrigger"
          value={validationTrigger}
          onChange={(e) => setValidationTrigger(e.target.value)}
        >
          <option value="onChange">onChange</option>
          <option value="onBlur">onBlur</option>
        </select>
      </div>

      {mode === "hooks" ? (
        <GenericFormFunction
          validationMode={validationMode}
          validationTrigger={validationTrigger}
        />
      ) : null}
      {mode === "class" ? (
        <GenericFormClass
          validationMode={validationMode}
          validationTrigger={validationTrigger}
        />
      ) : null}
    </div>
  );
}
