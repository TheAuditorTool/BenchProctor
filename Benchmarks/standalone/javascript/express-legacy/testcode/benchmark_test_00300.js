// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { escapeHtml } = require("./shared");
const express = require("express");

async function activateTerms(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const snapshot = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = snapshot.value;
  const elementPiece = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const panel = elementPiece.get(String(data));
  if (panel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(panel)) + '">');
}

const router = express.Router();
router.post("/activate", (req, res, next) => activateTerms(req, res).catch(next));
module.exports = router;
