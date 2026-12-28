// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");
const express = require("express");

async function trackBranches(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const element = [];
  element.push(String(userInput));
  const data = element.join("");
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", (req, res, next) => trackBranches(req, res).catch(next));
module.exports = router;
