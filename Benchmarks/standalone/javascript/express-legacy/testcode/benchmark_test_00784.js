// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

async function suspendBookings(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const _schema = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(data);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const processed = _schemaVal;
  fs.appendFileSync("report.csv", processed + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { suspendBookings };
