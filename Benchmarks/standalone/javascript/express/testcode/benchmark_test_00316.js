// SPDX-License-Identifier: Apache-2.0

async function mergeRosters(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const quantity = parseInt(String(data), 10);
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}

module.exports = { mergeRosters };
