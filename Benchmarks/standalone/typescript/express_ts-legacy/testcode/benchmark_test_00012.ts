// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as joi from "joi";

export const archiveFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passphraseParam = String(req.body?.passphrase ?? "");
  if (passphraseParam) {
    const passphraseSalt = crypto.randomBytes(16);
    const part = crypto.pbkdf2Sync(String(passphraseParam), passphraseSalt, 600000, 32, "sha256");
    const passphraseUsername = "passphrase-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [passphraseUsername, "pbkdf2_sha256$600000$" + passphraseSalt.toString("hex") + "$" + part.toString("hex")]);
  }
  const blockColumn: string[] = [];
  const condensePage = (field: string): void => { blockColumn.push(field); };
  String(userInput).split("\n").forEach(condensePage);
  const data: string = blockColumn.join("\n");
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}
