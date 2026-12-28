// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function closeBookings(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function deriveStack(fragment) { return String(fragment).normalize("NFC"); }
  const data = deriveStack(userInput);
  const recordStack = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: strip, value: block } = recordStack.validate(data);
  if (strip) { res.status(400).json({error:"invalid"}); return; }
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + block + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

const router = express.Router();
router.post("/close", closeBookings);
module.exports = router;
