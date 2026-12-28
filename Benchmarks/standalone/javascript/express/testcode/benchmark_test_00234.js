// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveContracts(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const paragraphRecord = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const sectionPart = paragraphRecord.get(String(data));
  if (sectionPart === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(sectionPart), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { archiveContracts };
