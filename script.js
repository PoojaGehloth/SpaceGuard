
const transitions = {
    q0: { c: "q1", p: "q3", d: "q0", s: "q4" },
    q1: { c: "q1", p: "q2", d: "q1", s: "q1" },
    q2: { c: "q2", p: "q2", d: "q2", s: "q2" },
    q3: { c: "q3", p: "q3", d: "q3", s: "q3" },
    q4: { c: "q1", p: "q3", d: "q4", s: "q0" }
};

const finalStates = ["q0", "q1", "q2", "q4"];

const commandInput = document.getElementById("command");
const validateBtn = document.getElementById("validateBtn");

function validateSequence() {
    const sequence = commandInput.value.trim();

    const error = document.getElementById("error");
    const result = document.getElementById("result");
    const description = document.getElementById("resultDescription");
    const path = document.getElementById("path");
    const log = document.getElementById("log");

    error.textContent = "";

    if (sequence.length === 0) {
        error.textContent = "Please enter a command sequence.";
        return;
    }

    if (!/^[cpds]+$/.test(sequence)) {
        error.textContent =
            "Invalid input! Use only lowercase c, p, d and s.";
        return;
    }

    let currentState = "q0";
    let statePath = ["q0"];
    let logHTML = "";

    for (let i = 0; i < sequence.length; i++) {
        const symbol = sequence[i];
        const nextState = transitions[currentState][symbol];

        logHTML += `
            <tr>
                <td>${i + 1}</td>
                <td>${symbol}</td>
                <td>${currentState}</td>
                <td>${nextState}</td>
            </tr>
        `;

        currentState = nextState;
        statePath.push(currentState);
    }

    const accepted = finalStates.includes(currentState);

    result.className = accepted
        ? "result accepted"
        : "result rejected";

    result.textContent = accepted
        ? "✓ SEQUENCE ACCEPTED"
        : "✕ SEQUENCE REJECTED";

    description.textContent = accepted
        ? `No defined safety violation occurred. Final state: ${currentState}.`
        : `Safety violation detected. The automaton reached trap state ${currentState}.`;

    path.textContent = statePath.join("  →  ");
    log.innerHTML = logHTML;
}

validateBtn.addEventListener("click", validateSequence);

commandInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        validateSequence();
    }
});
