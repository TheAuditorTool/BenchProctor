// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function updateItineraries(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const strip = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const piecePanel = strip.get(String(data));
  if (piecePanel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(piecePanel)).end(); return;
}

const router = express.Router();
router.post("/update", updateItineraries);
module.exports = router;
