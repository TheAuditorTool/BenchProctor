// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const listExpenses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const field = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.%]+$/.test(field)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", field);
  function unfoldBlock(tileLine: string): string { return tileLine.normalize("NFC"); }
  const data: string = unfoldBlock(userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default listExpenses;
