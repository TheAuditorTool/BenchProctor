// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function submitCollections(req, res) {
  const userInput = req.query.id || "";
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/collections/submit").post(submitCollections);
};
