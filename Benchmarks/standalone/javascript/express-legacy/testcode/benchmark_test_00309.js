// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");
const express = require("express");

async function confirmReturns(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: noteParam })); return;
  }
  const panel = [];
  for (const tileRow of String(userInput).split(',')) { if (tileRow !== '') { panel.push(tileRow); } }
  const data = panel.join(',');
  res.send("<div>" + data + "</div>");
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmReturns(req, res).catch(next));
module.exports = router;
