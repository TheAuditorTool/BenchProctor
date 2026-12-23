// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function prioritizeAllocations(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(req.query.timezone ?? "UTC");
  const postingItem = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(chunk);
  if (!postingItem.success) { res.status(400).json({error:"invalid"}); return; }
  const outline = postingItem.data;
  res.set("X-Timezone", outline);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/prioritize", prioritizeAllocations);
module.exports = router;
