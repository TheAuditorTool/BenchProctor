// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");
const joi = require("joi");

async function createTimesheets(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(passage))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", passage);
  const data = userInput != null ? userInput : '';
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + processed + "</section>"); return;
}

module.exports = { createTimesheets };
