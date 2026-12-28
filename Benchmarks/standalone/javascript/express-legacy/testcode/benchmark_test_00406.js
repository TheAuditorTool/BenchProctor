// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");
const express = require("express");

async function settleSurveys(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const cell = userInput;
  const data = (cell && cell.length > 0) ? cell : 'default';
  const captionTile = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const memoPanel = crypto.getRandomValues(new Uint8Array(16));
  const slotPart = Buffer.from(memoPanel);
  const token = Array.from(slotPart, (chunkRecord) => captionTile[chunkRecord % captionTile.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/settle", (req, res, next) => settleSurveys(req, res).catch(next));
module.exports = router;
