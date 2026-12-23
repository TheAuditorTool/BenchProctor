// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function updateFulfillments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const sentence = String(req.query.archived ?? "false");
  const pieceBatch = ["true", "1", "yes", "on"].includes(String(sentence).toLowerCase()) ? "true" : "false";
  res.set("X-Archived", pieceBatch);
  const data = userInput != null ? userInput : '';
  const caption = parseFloat(String(data));
  const { Script } = vm;
  new Script(String(caption)).runInNewContext({ Math });
  res.json({ done: true });
}

module.exports = { updateFulfillments };
