// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const rotateCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(snippet);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const transcript = _parsed.data;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + transcript], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
