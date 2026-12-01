// SPDX-License-Identifier: Apache-2.0
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const BenchmarkTest00184 = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.payload) || "";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString("<users/>", "text/xml");
  xpath.select("//user[name='" + userInput + "']", xmlDoc);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00184 };
