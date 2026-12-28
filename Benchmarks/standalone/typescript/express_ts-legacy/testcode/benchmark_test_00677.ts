// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

const archivePositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const subject = String(req.query.layout ?? "index.html");
  let sentencePiece = "";
  try { sentencePiece = fs.realpathSync(path.resolve("/var/app/data", subject)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!sentencePiece.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(sentencePiece) ? "custom" : "standard");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}

export default archivePositions;
