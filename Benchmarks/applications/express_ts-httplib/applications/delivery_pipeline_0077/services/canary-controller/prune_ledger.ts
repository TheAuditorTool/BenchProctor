// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const pruneLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const quotation = _requestDoc.value;
  const transcript = nodeUtil.format("%s", quotation);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + transcript], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
