// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const express = require("express");

async function batchLeases(req, res) {
  const userInput = req.cookies.session_token || "";
  const [data] = String(userInput).split(',');
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

const router = express.Router();
router.post("/batch", batchLeases);
module.exports = router;
