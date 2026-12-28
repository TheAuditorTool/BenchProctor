// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function duplicateRegistrations(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const sheet = JSON.parse(data);
  nodeSerialize.serialize(sheet);
  res.json({ done: true });
}

module.exports = duplicateRegistrations;
