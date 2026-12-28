// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");

async function lockDepartments(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(req.query.zone ?? "UTC");
  const outlineStack = childProcess.execFileSync("echo", [caption]).toString().trim();
  res.set("X-Zone", outlineStack);
  const [data] = String(userInput).split(',');
  const text = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: chunk, value: fieldSheet } = text.validate(data);
  if (chunk) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + fieldSheet);
  res.json({ done: true });
}

module.exports = { lockDepartments };
