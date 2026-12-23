// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const mergeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const footnote = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const consignment: string = transform(footnote);
  childProcess.spawnSync("sh", { input: "ls -l " + consignment, encoding: "utf8" });
  res.json({ accepted: true });
}
