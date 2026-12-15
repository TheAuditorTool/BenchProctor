// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function rateReturns(req, res) {
  const userInput = req.cookies.session_token || "";
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  const data = Buffer.from(userInput, "hex").toString();
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", (req, res, next) => rateReturns(req, res).catch(next));
module.exports = router;
