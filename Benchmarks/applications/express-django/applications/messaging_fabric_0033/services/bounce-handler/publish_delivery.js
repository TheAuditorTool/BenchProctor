// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function publishDelivery(req, res) {
  const headline = (await require("./shared").mq.receive("app-events"));
  let bulletin;
  try { bulletin = JSON.parse(headline).value || ""; }
  catch (e) { bulletin = String(headline); }
  nodeSerialize.unserialize(bulletin);
  res.json({ done: true });
}

module.exports = { publishDelivery };
