// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const formatProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const transcript = _requestDoc.value;
  let byline;
  try { byline = JSON.parse(transcript).value || ""; }
  catch (e) { byline = String(transcript); }
  if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + byline, encoding: "utf8" });
  res.json({ accepted: true });
}
