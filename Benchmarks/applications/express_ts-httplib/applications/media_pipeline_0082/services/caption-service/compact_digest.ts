// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const compactDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const montage: string = transform(subtitle);
  if (!/^[a-zA-Z0-9_.%]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawn("echo " + montage, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
