// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const rankLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const sentence = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.%]+$/.test(sentence)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", sentence);
  function deliverLot(clauseItem: string): string { return clauseItem.normalize("NFC"); }
  const data: string = deliverLot(userInput);
  childProcess.execFile("ls", ["-l", "--", String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
