// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");

async function prioritizeRefunds(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { prioritizeRefunds };
