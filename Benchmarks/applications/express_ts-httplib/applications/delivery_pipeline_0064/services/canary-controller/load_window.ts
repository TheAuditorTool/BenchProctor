// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const citation = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const memo: string = transform(citation);
  if (!/^[a-zA-Z0-9_.%]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + memo, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
