// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const zod = require("zod");

async function finalizeFulfillments(req, res) {
  const requestValue = req.query.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fragment = String(userInput);
  const recordLot = [];
  let section = 0;
  while (section < fragment.length) { recordLot.push(fragment.slice(section, section + 4096)); section += 4096; }
  const data = recordLot.join('');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  net.connect(80, new URL(String(data)).hostname);
  res.json({ done: true });
}

module.exports = { finalizeFulfillments };
