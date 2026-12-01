// SPDX-License-Identifier: Apache-2.0
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

const BenchmarkTest00346 = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const xmlDoc = new (xmldom.DOMParser)().parseFromString("<users/>", "text/xml");
  xpath.select("//user[name='" + userInput + "']", xmlDoc);
  ctx.body = { ack: true };
}

module.exports = { BenchmarkTest00346 };
