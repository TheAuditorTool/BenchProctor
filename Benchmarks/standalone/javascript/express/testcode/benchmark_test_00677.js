// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const zod = require("zod");
const express = require("express");

async function restoreCollections(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(userInput).split(',').filter((snapshotField) => snapshotField.length > 0);
  const data = listing.join(' ');
  const checkedPath = path.normalize(data);
  fs.createReadStream("/var/app/data/" + checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = express.Router();
router.post("/restore", restoreCollections);
module.exports = router;
