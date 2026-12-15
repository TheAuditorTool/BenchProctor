// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const synopsis = _requestDoc.value;
  const citation = String(synopsis).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(citation))) { res.status(400).json({error:"invalid"}); return; }
  const preface = citation;
  childProcess.exec("echo " + preface, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
