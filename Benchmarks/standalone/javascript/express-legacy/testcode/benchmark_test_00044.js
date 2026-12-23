// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function pinLocations(req, res) {
  const userInput = req.headers.accept || "";
  const topic = String(userInput);
  let data;
  switch (topic.startsWith('{') ? 'json' : 'text') {
    case 'json': data = topic.normalize('NFC'); break;
    default: data = topic; break;
  }
  const subjectLeaf = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + subjectLeaf + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = (app) => {
  app.route("/locations/pin").post((req, res, next) => pinLocations(req, res).catch(next));
};
