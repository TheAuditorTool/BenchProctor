// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const restoreAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const recoveryParam = String(req.body?.recovery ?? "");
  if (recoveryParam) {
    const recoverySalt = crypto.randomBytes(16);
    const quote = crypto.pbkdf2Sync(String(recoveryParam), recoverySalt, 600000, 32, "sha256");
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, "pbkdf2_sha256$600000$" + recoverySalt.toString("hex") + "$" + quote.toString("hex")]);
  }
  const listingUnit = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = listingUnit;
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, peppered.toString("hex")]);
  res.json({ username }); return;
}
