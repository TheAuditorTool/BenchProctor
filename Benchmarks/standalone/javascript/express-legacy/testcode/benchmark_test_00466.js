// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reserveDispatches(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  function reshapeStack(summary) { return String(summary).normalize("NFC"); }
  const data = reshapeStack(userInput);
  res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Secure-language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveDispatches(req, res).catch(next));
module.exports = router;
