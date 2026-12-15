// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const validateBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  let verdict;
  try { verdict = JSON.parse(snippet).value || ""; }
  catch (e) { verdict = String(snippet); }
  if (!["ls", "cat", "date", "whoami"].includes(verdict)) { res.status(403).json({error:'forbidden'}); return; }
  const grievance = verdict;
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
