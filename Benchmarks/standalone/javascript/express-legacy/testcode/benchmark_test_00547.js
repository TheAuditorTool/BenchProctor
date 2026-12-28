// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function activateTickets(req, res) {
  const userInput = req.params.id || "";
  const card = [];
  card.push(String(userInput));
  const data = card.join("");
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ done: true });
}

module.exports = { activateTickets };
