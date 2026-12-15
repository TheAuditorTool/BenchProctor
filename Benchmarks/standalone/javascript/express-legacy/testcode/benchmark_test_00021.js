// SPDX-License-Identifier: Apache-2.0
const https = require("https");

async function unlockProjects(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
  res.json({ done: true });
}

module.exports = { unlockProjects };
