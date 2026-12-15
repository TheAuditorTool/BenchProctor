// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

const mergeDrivers = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  const directoryDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/directory.xml", "utf8"), "text/xml");
  const selectDirectory = xpath.useNamespaces({ dir: "urn:example:directory" });
  const teamNode = selectDirectory("//dir:member[@uid='" + parsedNum + "']/dir:team", directoryDoc, true);
  ctx.body = { found: Boolean(teamNode) }; return;
}

module.exports = mergeDrivers;
