// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");

async function scheduleCampaigns(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const data = decodeURIComponent(userInput);
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { scheduleCampaigns };
