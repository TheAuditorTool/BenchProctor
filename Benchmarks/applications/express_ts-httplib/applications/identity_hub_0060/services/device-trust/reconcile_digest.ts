// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const reconcileDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  let persona;
  try { persona = JSON.parse(paragraph).value || paragraph; }
  catch (e) { persona = paragraph; }
  let blurb = "";
  try { blurb = fs.realpathSync(path.resolve("/var/app/data", persona)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!blurb.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(blurb).on("error", () => res.status(404).end()).pipe(res); return;
}
