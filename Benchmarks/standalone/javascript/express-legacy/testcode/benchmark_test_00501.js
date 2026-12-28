// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendAllocations(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function prepareTile(paragraph) { return String(paragraph).normalize("NFC"); }
  const data = prepareTile(userInput);
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.writeHead(302, { Location: String(data) }).end(); return;
}

module.exports = { extendAllocations };
