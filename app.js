
const analyzeButton = document.getElementById("analyzeButton");
const problemInput = document.getElementById("problemInput");
const results = document.getElementById("results");

function analyzeProblem(problem) {
  const text = problem.toLowerCase();

  if (
    text.includes("cabinet") ||
    text.includes("wall") ||
    text.includes("move") ||
    text.includes("shift")
  ) {
    return {
      issue: "Possible unintended object movement",
      cause: "Objects may share a group, component, or editing relationship. This needs to be checked against the actual model.",
      solution: "Inspect the cabinet and wall separately. Check their group or component structure before making further changes.",
      caution: "Do not separate or move objects until you have confirmed their relationships and saved a backup."
    };
  }

  if (
    text.includes("face") ||
    text.includes("surface") ||
    text.includes("hole") ||
    text.includes("geometry")
  ) {
    return {
      issue: "Possible geometry problem",
      cause: "The geometry may contain disconnected edges, intersecting surfaces, or an incomplete face.",
      solution: "Inspect the surrounding edges and surfaces. Check whether the geometry is connected and whether the edges form a closed boundary.",
      caution: "Avoid deleting geometry until you understand how it connects to the surrounding model."
    };
  }

  if (
    text.includes("slow") ||
    text.includes("freeze") ||
    text.includes("crash") ||
    text.includes("lag")
  ) {
    return {
      issue: "Possible model performance problem",
      cause: "Large models, complex geometry, high-resolution textures, or excessive components can affect performance.",
      solution: "Check model complexity, unused assets, and texture sizes. Save a backup before attempting to optimize the file.",
      caution: "Do not remove components or materials without checking whether they are needed."
    };
  }

  return {
    issue: "Additional information needed",
    cause: "There isn't enough information to confidently identify the source of the problem.",
    solution: "Describe what you were doing immediately before the issue appeared, what changed, and which objects were affected.",
    caution: "No correction should be made until the problem is better understood."
  };
}

analyzeButton.addEventListener("click", () => {
  const problem = problemInput.value.trim();

  if (!problem) {
    problemInput.focus();
    problemInput.placeholder = "Please describe your modeling issue first.";
    return;
  }

  const diagnosis = analyzeProblem(problem);

  results.innerHTML = `
    <div class="results-content">
      <span class="tag">INITIAL DIAGNOSIS</span>

      <p class="result-label">DETECTED ISSUE</p>
      <h3>${diagnosis.issue}</h3>

      <p class="result-label">POSSIBLE CAUSE</p>
      <p class="result-text">${diagnosis.cause}</p>

      <p class="result-label">RECOMMENDED NEXT STEP</p>
      <p class="result-text">${diagnosis.solution}</p>

      <p class="result-label">IMPORTANT</p>
      <p class="result-text">${diagnosis.caution}</p>

      <div class="result-actions">
        <button id="reviseButton">Add more details</button>
        <button id="clearButton">Clear diagnosis</button>
      </div>
    </div>
  `;

  document.getElementById("reviseButton").addEventListener("click", () => {
    problemInput.focus();
  });

  document.getElementById("clearButton").addEventListener("click", () => {
    problemInput.value = "";
    results.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✳</div>
        <h3>Your design, your control.</h3>
        <p>Your diagnosis and recommended solutions will appear here.</p>
      </div>
    `;
  });
});
