// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const summarizeIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const note = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const byline: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + byline);
  res.json({ accepted: true });
}
