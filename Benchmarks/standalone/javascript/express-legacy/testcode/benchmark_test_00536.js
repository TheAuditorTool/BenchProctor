// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const zod = require("zod");
const express = require("express");

async function holdCarriers(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = userInput;
  const data = (outline && outline.length > 0) ? outline : 'default';
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

const router = express.Router();
router.post("/hold", (req, res, next) => holdCarriers(req, res).catch(next));
module.exports = router;
