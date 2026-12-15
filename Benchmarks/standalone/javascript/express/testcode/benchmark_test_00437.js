// SPDX-License-Identifier: Apache-2.0

async function prioritizeAllocations(req, res) {
  const userInput = req.query.id || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  res.location(String(data)).sendStatus(303); return;
}

module.exports = { prioritizeAllocations };
