// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function planDepartments(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function prepareGroup(excerpt) { return String(excerpt).normalize("NFC"); }
  const data = prepareGroup(userInput);
  const pieceCard = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const row = pieceCard.get(String(data));
  if (row === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.writeHead(302, { Location: String(row) }).end(); return;
}

const router = express.Router();
router.post("/plan", (req, res, next) => planDepartments(req, res).catch(next));
module.exports = router;
