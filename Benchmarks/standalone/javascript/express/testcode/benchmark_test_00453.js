// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const express = require("express");

async function pinParcels(req, res) {
  const userInput = req.body?.field || "";
  const portion = String(req.query.ratio ?? "0.5");
  const headingLeaf = parseFloat(String(portion));
  res.set("X-Ratio", String(headingLeaf));
  function tidyBlock(sheet) { return String(sheet).normalize("NFC"); }
  const data = tidyBlock(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/pin", pinParcels);
module.exports = router;
