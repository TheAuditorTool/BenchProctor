// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  const fields = new Map([["value", String(headline)]]);
  const tagline = fields.get("value") ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(tagline)) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + tagline, "utf8");
  res.send(fileContent);
}
