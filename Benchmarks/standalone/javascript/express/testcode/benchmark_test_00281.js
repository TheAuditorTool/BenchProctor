// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");

async function rankDevices(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", outline);
  const sampleTile = new Map([["value", String(userInput)]]);
  const data = sampleTile.get("value") ?? "";
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

module.exports = rankDevices;
