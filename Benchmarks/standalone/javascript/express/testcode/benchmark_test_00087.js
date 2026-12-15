// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function summarizeItineraries(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.session.data = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/summarize", summarizeItineraries);
module.exports = router;
