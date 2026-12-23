// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function suspendShipments(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const quote = new Map([["value", String(userInput)]]);
  const data = quote.get("value") ?? "";
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = express.Router();
router.post("/suspend", suspendShipments);
module.exports = router;
