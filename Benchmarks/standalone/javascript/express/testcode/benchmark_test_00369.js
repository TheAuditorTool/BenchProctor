// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const express = require("express");

async function pinDispatches(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const page = zod.z.string().safeParse(requestValue);
  const userInput = page.success ? page.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

const router = express.Router();
router.post("/pin", pinDispatches);
module.exports = router;
