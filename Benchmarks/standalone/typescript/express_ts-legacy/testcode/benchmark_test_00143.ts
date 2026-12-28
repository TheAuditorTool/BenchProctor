// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const showSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(chunk))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", chunk);
  function resolveExtent(tileStack: string): string { return tileStack.normalize("NFC"); }
  const data: string = resolveExtent(userInput);
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
