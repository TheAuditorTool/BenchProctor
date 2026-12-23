// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function confirmContracts(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const subject = new Map([["value", String(userInput)]]);
  const data = subject.get("value") ?? "";
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = express.Router();
router.post("/confirm", confirmContracts);
module.exports = router;
