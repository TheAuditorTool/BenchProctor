// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function showKits(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (sessionException) { data = userInput; }
  const lodash = require("lodash");
  const text = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...text]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/show", (req, res, next) => showKits(req, res).catch(next));
module.exports = router;
