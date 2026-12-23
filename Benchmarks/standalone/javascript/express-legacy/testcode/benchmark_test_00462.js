// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const express = require("express");

async function notifyPayouts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = `${userInput}`;
  const checkedPath = path.normalize(data);
  fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyPayouts(req, res).catch(next));
module.exports = router;
