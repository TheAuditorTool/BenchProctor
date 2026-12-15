// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function batchCoupons(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/batch", (req, res, next) => batchCoupons(req, res).catch(next));
module.exports = router;
