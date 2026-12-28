// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function createEvents(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = `${userInput}`;
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = createEvents;
