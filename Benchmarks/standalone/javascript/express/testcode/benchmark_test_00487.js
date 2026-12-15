// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function detailForecasts(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = userInput != null ? userInput : '';
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/forecasts/detail").post(detailForecasts);
};
