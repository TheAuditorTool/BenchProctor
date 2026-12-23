// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const joi = require("joi");
const express = require("express");

async function closeContacts(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const templateParam = String(req.query.template ?? "readme.md");
  const page = "/var/app/data/" + path.basename(templateParam);
  res.set("X-Template", fs.existsSync(page) ? "custom" : "standard");
  const postingPanel = String(userInput);
  const fragment = Object.freeze({ payload: postingPanel, size: Buffer.byteLength(postingPanel) });
  if (fragment.size > 1048576) { throw new RangeError("payload too large"); }
  const data = fragment.payload;
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

const router = express.Router();
router.post("/close", (req, res, next) => closeContacts(req, res).catch(next));
module.exports = router;
