// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  let restock;
  try { restock = JSON.parse(heading).value || ""; }
  catch (e) { restock = String(heading); }
  if (!["ls", "cat", "date", "whoami"].includes(restock)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
  res.json({ accepted: true });
}
