// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function closeTrainings(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = String(req.query.scale ?? "1.5");
  const topicSheet = parseFloat(String(piece));
  res.set("X-Scale", String(topicSheet));
  const data = String(userInput).split(",").map((topic) => topic.trim()).join(",");
  const memo = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + memo + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

module.exports = { closeTrainings };
