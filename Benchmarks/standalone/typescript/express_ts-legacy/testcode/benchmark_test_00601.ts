// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const approveClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.layout ?? "index.html");
  let sampleExtent = "";
  try { sampleExtent = fs.realpathSync(path.resolve("/var/app/data", element)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!sampleExtent.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(sampleExtent) ? "custom" : "standard");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
