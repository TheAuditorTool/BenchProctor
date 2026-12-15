// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function reconcileTasks(req, res) {
  const userInput = req.body?.multipart_field || "";
  const data = String(userInput).split(",").map((part) => part.trim()).join(",");
  const { stringifySetCookie } = require("cookie");
  res.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(data), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

const router = express.Router();
router.post("/reconcile", reconcileTasks);
module.exports = router;
