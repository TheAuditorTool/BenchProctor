// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const buildIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const heading = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const ledger: string = transform(heading);
  if (!["ls", "cat", "date", "whoami"].includes(ledger)) { res.status(403).json({error:'forbidden'}); return; }
  const disbursement = ledger;
  childProcess.spawn("echo " + disbursement, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
