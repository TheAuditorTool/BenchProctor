// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function reopenTenants(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}

const router = express.Router();
router.post("/reopen", reopenTenants);
module.exports = router;
