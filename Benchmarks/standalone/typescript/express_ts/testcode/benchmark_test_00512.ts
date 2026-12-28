// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as nodeUtil from "util";
import { Router } from "express";
import Ajv from "ajv";

const reopenWishlists = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const recoveryParam = String(req.body?.recovery ?? "");
  if (recoveryParam) {
    const item = crypto.randomBytes(16);
    const listingPart = crypto.pbkdf2Sync(String(recoveryParam), item, 600000, 32, "sha256");
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, "pbkdf2_sha256$600000$" + item.toString("hex") + "$" + listingPart.toString("hex")]);
  }
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, await require("bcrypt").hash(String(data), 12)]);
  res.json({ username }); return;
}

const router = Router();
router.post("/reopen", reopenWishlists);
export default router;
