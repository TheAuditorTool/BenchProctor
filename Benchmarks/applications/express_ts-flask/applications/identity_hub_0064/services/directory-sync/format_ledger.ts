// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const formatLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const persona = String(passage).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
