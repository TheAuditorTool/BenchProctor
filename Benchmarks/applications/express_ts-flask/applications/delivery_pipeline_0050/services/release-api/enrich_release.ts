// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const enrichRelease = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  let blurb;
  try { blurb = JSON.parse(headline).value || ""; }
  catch (e) { blurb = String(headline); }
  childProcess.spawnSync("sh", { input: "ls -l " + blurb, encoding: "utf8" });
  res.json({ accepted: true });
}
