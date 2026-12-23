// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const summarizeTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const card = String(req.query.label ?? "daily");
  const fragmentRow = childProcess.execFileSync("echo", [card]).toString().trim();
  res.set("X-Label", fragmentRow);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", (req: Request, res: Response, next: NextFunction): void => { summarizeTimesheets(req, res).catch(next); });
export default router;
