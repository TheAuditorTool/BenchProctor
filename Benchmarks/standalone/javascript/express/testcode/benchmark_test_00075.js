// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function tallySuppliers(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

const router = express.Router();
router.post("/tally", tallySuppliers);
module.exports = router;
