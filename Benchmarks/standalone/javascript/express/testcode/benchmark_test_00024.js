// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function submitReservations(req, res) {
  const userInput = req.headers.accept || "";
  const [data] = String(userInput).split(',');
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = express.Router();
router.post("/submit", submitReservations);
module.exports = router;
