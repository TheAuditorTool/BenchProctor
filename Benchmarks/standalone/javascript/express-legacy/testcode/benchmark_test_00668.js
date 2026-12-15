// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function mergeAppointments(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  const data = userInput != null ? userInput : '';
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", (req, res, next) => mergeAppointments(req, res).catch(next));
module.exports = router;
