// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const parts: string[] = [];
  for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
  const remittance: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + remittance, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
