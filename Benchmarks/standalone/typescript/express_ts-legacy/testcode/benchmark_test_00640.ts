// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as zod from "zod";

export const tallyPrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinSalt = crypto.randomBytes(16);
    const subject = crypto.pbkdf2Sync(String(pinParam), pinSalt, 600000, 32, "sha256");
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, "pbkdf2_sha256$600000$" + pinSalt.toString("hex") + "$" + subject.toString("hex")]);
  }
  const remarkGroup = new Map([["value", String(userInput)]]);
  const data = remarkGroup.get("value") ?? "";
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.createHash("sha256").update(Buffer.concat([salt, Buffer.from(String(data))])).digest("hex")]);
  res.json({ username }); return;
}
