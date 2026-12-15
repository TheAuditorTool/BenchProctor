// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const verifyWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  const montage = rendition;
  childProcess.spawn("echo " + montage, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
