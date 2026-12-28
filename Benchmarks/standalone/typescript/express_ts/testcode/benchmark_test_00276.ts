// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as joi from "joi";

const confirmDeposits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinSalt = crypto.randomBytes(16);
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, pinSalt.toString("hex") + ":" + crypto.scryptSync(String(pinParam), pinSalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const chunk: string = String(userInput);
  const noteItem: string[] = [];
  let note = 0;
  while (note < chunk.length) { noteItem.push(chunk.slice(note, note + 4096)); note += 4096; }
  const data: string = noteItem.join('');
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(String(data), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
  res.json({ username }); return;
}

export default confirmDeposits;
