// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reopenReviews(req, res) {
  const userInput = req.headers.referer || "";
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(data);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const processed = _parsed.data;
  const cell = String(processed);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

module.exports = reopenReviews;
