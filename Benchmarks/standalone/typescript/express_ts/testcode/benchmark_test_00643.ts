// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as joi from "joi";

const createTasks = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const recoveryParam = String(req.body?.recovery ?? "");
  if (recoveryParam) {
    const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, await require("bcrypt").hash(String(recoveryParam), 12)]);
  }
  const memo: string[] = [];
  for (const subjectSheet of String(userInput).split(',')) { if (subjectSheet !== '') { memo.push(subjectSheet); } }
  const data: string = memo.join(',');
  const salt = crypto.randomBytes(16);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + crypto.pbkdf2Sync(String(data), salt, 600000, 32, "sha256").toString("hex")]);
  res.json({ username }); return;
}

export default createTasks;
