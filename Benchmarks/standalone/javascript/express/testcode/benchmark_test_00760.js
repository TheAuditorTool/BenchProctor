// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function createTenants(req, res) {
  const userInput = req.headers.referer || "";
  const tile = String(req.query.ratio ?? "0.5");
  const remarkBlock = parseFloat(String(tile));
  res.set("X-Ratio", String(remarkBlock));
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (messageError) { data = userInput; }
  const quote = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!quote.success) { res.status(400).json({error:"invalid"}); return; }
  const page = quote.data;
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + page + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { createTenants };
