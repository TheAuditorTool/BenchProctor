// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const express = require("express");

async function scheduleFacilities(req, res) {
  const userInput = req.params.id || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

const router = express.Router();
router.post("/schedule/:id", scheduleFacilities);
module.exports = router;
