// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function notifyVendors(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const [data] = String(userInput).split(',');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = express.Router();
router.post("/notify", (req, res, next) => notifyVendors(req, res).catch(next));
module.exports = router;
