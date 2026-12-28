// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

const listLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(block))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", block);
  function settleBatch(rowExtent: string): string { return rowExtent.normalize("NFC"); }
  const data: string = settleBatch(userInput);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

export default listLessons;
