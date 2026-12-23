// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function tallyItineraries(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyItineraries"])).rows[0]?.value ?? "");
  const quote = parseFloat(String(userInput));
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + quote + "']/dir:team", directoryDoc, true);
  res.json({ found: Boolean(teamNode) }); return;
}

async function storeTallyItineraries(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyItineraries", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/itineraries/tally").post(tallyItineraries);
  app.route("/itineraries/tally/draft").post(storeTallyItineraries);
};
