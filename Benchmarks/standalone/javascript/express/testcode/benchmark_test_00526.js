// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const express = require("express");

async function settleBatches(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const strip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(strip);
  const userInput = strip.value;
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = nodeUtil.format("%s", userInput);
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "token", value: String(data), path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

const router = express.Router();
router.post("/settle/:id", settleBatches);
module.exports = router;
