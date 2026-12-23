// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function rankBalances(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const caption = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const { Script } = vm;
  new Script(String(caption)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { rankBalances };
