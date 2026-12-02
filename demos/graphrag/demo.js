const choices = document.querySelector("#scenario-choices");
const status = document.querySelector("#status");
const retry = document.querySelector("#retry");
const reset = document.querySelector("#reset");
const answer = document.querySelector("#answer");
const question = document.querySelector("#answer-question");
const answerBody = document.querySelector("#answer-body");
const sources = document.querySelector("#sources");
const trace = document.querySelector("#trace");
const traceEmpty = document.querySelector("#trace-empty");

function node(tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  return element;
}

function displayScenario(scenario, selected) {
  for (const button of choices.children) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  question.textContent = scenario.question;
  answerBody.textContent = scenario.answer;
  sources.replaceChildren(...scenario.sources.map(({ title, reference, excerpt }) => {
    const source = document.createElement("details");
    source.append(node("summary", title), node("p", reference), node("p", excerpt));
    return source;
  }));
  trace.replaceChildren(...scenario.trace.map(({ step, detail }) => {
    const item = document.createElement("li");
    item.append(node("strong", step), node("span", detail));
    return item;
  }));
  answer.hidden = false;
  trace.hidden = false;
  traceEmpty.hidden = true;
  reset.disabled = false;
  status.textContent = "샘플 답변과 요청 흐름을 표시했습니다.";
}

function clearScenario() {
  const first = choices.querySelector("button");
  for (const button of choices.children) button.setAttribute("aria-pressed", "false");
  answer.hidden = true;
  trace.hidden = true;
  traceEmpty.hidden = false;
  reset.disabled = true;
  status.textContent = "체험을 초기화했습니다. 질문을 선택하세요.";
  first?.focus();
}

async function loadScenarios() {
  retry.hidden = true;
  status.textContent = "샘플 질문을 불러오는 중입니다.";
  try {
    const response = await fetch("./scenarios.json");
    if (!response.ok) throw new Error(String(response.status));
    const scenarios = await response.json();
    if (!Array.isArray(scenarios) || scenarios.length === 0) throw new Error("No scenarios");
    choices.replaceChildren(...scenarios.map((scenario) => {
      const button = node("button", scenario.question);
      button.type = "button";
      button.className = "scenario-button";
      button.dataset.scenario = scenario.id;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => displayScenario(scenario, button));
      return button;
    }));
    status.textContent = "질문을 선택하세요.";
  } catch {
    status.textContent = location.protocol === "file:"
      ? "로컬 HTTP 서버나 GitHub Pages에서 이 페이지를 열면 샘플 질문을 불러올 수 있습니다."
      : "샘플 질문을 불러오지 못했습니다. 다시 시도해 주세요.";
    retry.hidden = false;
  }
}

reset.addEventListener("click", clearScenario);
retry.addEventListener("click", loadScenarios);
loadScenarios();
