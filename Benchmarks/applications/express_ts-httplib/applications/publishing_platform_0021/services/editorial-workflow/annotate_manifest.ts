// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const annotateManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const byline = `${preface}`;
  if (!/^[a-zA-Z0-9_.%]+$/.test(byline)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + byline);
  res.json({ accepted: true });
}
