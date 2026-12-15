// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const normalizeSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(remark);
  childProcess.execSync("echo " + bulletin);
  res.json({ accepted: true });
}
