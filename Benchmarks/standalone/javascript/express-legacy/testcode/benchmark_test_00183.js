// SPDX-License-Identifier: Apache-2.0

async function prioritizeFleets(req, res) {
  const userInput = req.query.id || "";
  const data = decodeURIComponent(userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

module.exports = { prioritizeFleets };
