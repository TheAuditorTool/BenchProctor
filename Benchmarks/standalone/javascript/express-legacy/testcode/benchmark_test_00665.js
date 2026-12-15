// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function reassignLeads(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(userInput)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/reassign", (req, res, next) => reassignLeads(req, res).catch(next));
module.exports = router;
