// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const compactRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
  const ledger: string = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(ledger)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
