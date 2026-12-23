// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function unlockPositions(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function tidyBlock(portion) { return String(portion).normalize("NFC"); }
  const data = tidyBlock(userInput);
  res.send("<div>" + data + "</div>");
}

const router = express.Router();
router.post("/unlock", unlockPositions);
module.exports = router;
