// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const exportMetric = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const cohort: string = normalize(remark);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(cohort);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const gauge = _parsed.data;
  childProcess.spawn("echo " + gauge, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
