// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function activateProducts(req, res) {
  const userInput = req.cookies.session_token || "";
  const notice = String(userInput);
  const recordPart = Object.freeze({ payload: notice, size: Buffer.byteLength(notice) });
  if (recordPart.size > 1048576) { throw new RangeError("payload too large"); }
  const data = recordPart.payload;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { activateProducts };
