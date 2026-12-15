// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const archivePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const memo = _requestDoc.value;
  let rendition;
  try { rendition = JSON.parse(memo).value || ""; }
  catch (e) { rendition = String(memo); }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  const montage = rendition;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + montage);
  res.json({ accepted: true });
}
