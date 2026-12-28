// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const extendItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const note = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(note);
  const userInput = note.value;
  const clauseBatch = String(req.query.report ?? "date");
  if (!["ls", "cat", "date", "whoami"].includes(clauseBatch)) { res.status(403).json({error:'forbidden'}); return; }
  res.set("X-Report", clauseBatch);
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  childProcess.execSync("echo " + data);
  res.json({ accepted: true });
}
