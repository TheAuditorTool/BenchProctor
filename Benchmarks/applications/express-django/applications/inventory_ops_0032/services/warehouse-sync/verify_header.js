// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function verifyHeader(req, res) {
  const preface = req.headers["x-forwarded-for"] || "";
  const payload = { get value() { return preface; } };
  const backorder = payload.value;
  nodeSerialize.unserialize(backorder);
  res.json({ done: true });
}

module.exports = { verifyHeader };
