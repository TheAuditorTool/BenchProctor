// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function prioritizeBranches(req, res) {
  const userInput = req.headers.accept || "";
  const detail = String(req.query.compact ?? "false");
  const textPiece = ["true", "1", "yes", "on"].includes(String(detail).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", textPiece);
  const [data] = String(userInput).split(',');
  req.session.data = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", (req, res, next) => prioritizeBranches(req, res).catch(next));
module.exports = router;
