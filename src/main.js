import { createApp } from "../lib/JaDyDoCo.js";
import { appMap, playgroundTemplate, remoteTemplate } from "./maps.js";
import { state } from "./state.js";

const app = createApp("#app");
const playgroundApp = createApp();
const remoteApp = createApp();

function updateNodeCount() {
  const count = document.querySelectorAll("#app *").length;
  state.generatedNodes = count;

  const nodeCount = document.querySelector("#nodeCount");
  if (nodeCount) nodeCount.textContent = String(count);
}

function renderPlayground() {
  const wrapper = document.querySelector("#playgroundOutput");
  playgroundApp.replace(playgroundTemplate(), wrapper);
  updateNodeCount();
}

async function loadRemoteData() {
  const status = document.querySelector("#remoteStatus");
  const wrapper = document.querySelector("#remoteResults");

  if (status) status.textContent = "Lade JSON-Daten …";

  try {
    await remoteApp.renderRemote({
      url: "./data/projects.json",
      wrapper,
      template: remoteTemplate,
    });

    if (status) status.textContent = "Remote-Daten erfolgreich gerendert.";
  } catch (error) {
    if (status) status.textContent = "Remote-Daten konnten nicht geladen werden. Nutze einen lokalen Server.";
    console.error(error);
  }

  updateNodeCount();
}

function resetDemo() {
  state.currentFilter = "all";
  const select = document.querySelector("#featureSelect");
  if (select) select.value = "all";
  renderPlayground();
}

function renderDemo() {
  app.replace(
    appMap({
      onResetDemo: resetDemo,
      onRenderAgain: renderDemo,
      onLoadRemote: loadRemoteData,
    }),
  );

  renderPlayground();
  updateNodeCount();
}

window.addEventListener("jadydoco:filter-change", renderPlayground);
renderDemo();
