// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as joi from "joi";

export const holdPartners = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinSalt = crypto.randomBytes(16);
    const page = crypto.pbkdf2Sync(String(pinParam), pinSalt, 600000, 32, "sha256");
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, "pbkdf2_sha256$600000$" + pinSalt.toString("hex") + "$" + page.toString("hex")]);
  }
  const data = String(userInput).split(",").map((subjectExtent) => subjectExtent.trim()).join(",");
  const row = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, row]);
  res.json({ username }); return;
}
