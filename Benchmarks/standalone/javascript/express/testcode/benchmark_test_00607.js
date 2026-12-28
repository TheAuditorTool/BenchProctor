// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const express = require("express");

async function duplicateArticles(req, res) {
  const userInput = req.cookies.session_token || "";
  const data = decodeURIComponent(userInput);
  const phrase = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(data);
  if (!phrase.success) { res.status(400).json({error:"invalid"}); return; }
  const partRecord = phrase.data;
  childProcess.exec("echo " + partRecord, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/duplicate", duplicateArticles);
module.exports = router;
