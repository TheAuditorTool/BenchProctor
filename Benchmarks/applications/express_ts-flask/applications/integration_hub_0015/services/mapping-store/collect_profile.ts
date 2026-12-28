// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const note = joi.string().validate(requestValue).value;
  const received = { value: String(note), receivedAt: Date.now() };
  const { value: handshake } = received;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const excerpt = "/var/app/data/" + handshake;
  fs.unlinkSync(excerpt);
  res.json({ accepted: true });
}
