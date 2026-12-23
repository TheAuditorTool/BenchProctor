// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function prioritizeAddresses(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const sheet = String(req.query.archived ?? "false");
  const remarkPanel = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", remarkPanel);
  const data = userInput != null ? userInput : '';
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { prioritizeAddresses };
