// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const summarizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  let grievance;
  try { grievance = JSON.parse(passage).value || ""; }
  catch (e) { grievance = String(passage); }
  childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
  res.json({ accepted: true });
}
