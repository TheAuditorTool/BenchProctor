// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const express = require("express");

async function publishDepartments(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sheet.value;
  const quoteTile = crypto.getRandomValues(new Uint8Array(12));
  const extent = Buffer.from(quoteTile);
  const token = extent.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/publish", (req, res, next) => publishDepartments(req, res).catch(next));
module.exports = router;
