// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function planPartners(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

module.exports = { planPartners };
