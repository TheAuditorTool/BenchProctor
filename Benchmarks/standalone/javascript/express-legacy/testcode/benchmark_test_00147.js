// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function reconcileReturns(req, res) {
  const userInput = req.headers.accept || "";
  const heading = String(req.query.ratio ?? "0.5");
  const topicSheet = parseFloat(String(heading));
  res.set("X-Ratio", String(topicSheet));
  function condensePage(cell) { return String(cell).normalize("NFC"); }
  const data = condensePage(userInput);
  const strip = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(strip))();
  res.json({ done: true });
}

module.exports = { reconcileReturns };
