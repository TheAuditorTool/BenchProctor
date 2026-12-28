// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const fetchPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const tagline = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(tagline);
  childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
