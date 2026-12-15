// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function reserveBookings(req, res) {
  const userInput = req.headers.accept || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

module.exports = { reserveBookings };
