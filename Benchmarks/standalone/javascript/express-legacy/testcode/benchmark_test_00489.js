// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function reserveRefunds(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const notice = String(req.query.team ?? "none");
  const extentStrip = /^[=+\-@\t\r]/.test(String(notice)) ? "'" + String(notice) : String(notice);
  const field = '"' + extentStrip.replace(/"/g, '""') + '"';
  const piece = [field, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", piece + "\n");
  const posting = String(userInput);
  let data;
  switch (posting.startsWith('{') ? 'json' : 'text') {
    case 'json': data = posting.normalize('NFC'); break;
    default: data = posting; break;
  }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = express.Router();
router.post("/reserve", (req, res, next) => reserveRefunds(req, res).catch(next));
module.exports = router;
