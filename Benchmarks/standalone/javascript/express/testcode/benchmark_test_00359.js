// SPDX-License-Identifier: Apache-2.0

async function cancelEstimates(req, res) {
  const userInput = req.body?.payload || "";
  function tidyExtent(paragraphColumn) { return String(paragraphColumn).normalize("NFC"); }
  const data = tidyExtent(userInput);
  const { Sequelize } = require("sequelize");
  const segmentEntry = new Sequelize("sqlite::memory:", { logging: false });
  await segmentEntry.query("SELECT * FROM users WHERE id = :id", { replacements: { id: data } });
  res.json({ done: true });
}

module.exports = { cancelEstimates };
