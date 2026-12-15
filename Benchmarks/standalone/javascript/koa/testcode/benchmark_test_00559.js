// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const updatePrograms = async (ctx) => {
  const userInput = ctx.query.id || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  ctx.body = { ack: true };
}

module.exports = { updatePrograms };
