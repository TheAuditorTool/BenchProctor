// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function normalizeHeader(req, res) {
  const requestValue = req.body.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(heading), receivedAt: Date.now() };
  const { value: cohort } = received;
  let _origin = "";
  try { const _target = new URL(String(cohort)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const axios = require("axios");
  await axios.head(String(cohort), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { normalizeHeader };
