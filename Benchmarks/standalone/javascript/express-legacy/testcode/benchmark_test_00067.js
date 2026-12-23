// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function planLeads(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/plan", (req, res, next) => planLeads(req, res).catch(next));
module.exports = router;
