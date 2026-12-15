// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reserveTransfers(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  console.info("user action: " + String(data));
  res.json({ done: true });
}

module.exports = { reserveTransfers };
