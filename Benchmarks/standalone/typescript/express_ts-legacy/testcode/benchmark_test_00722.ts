// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const closeEnrollments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = String(req.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(sheet)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Report", sheet);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const textRow = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: notice, value: strip } = textRow.validate(data);
  if (notice) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + strip, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
