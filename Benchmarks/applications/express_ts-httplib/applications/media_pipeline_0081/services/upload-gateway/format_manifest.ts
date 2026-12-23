// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const formatManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const rendition = preface != null ? preface : '';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(rendition);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const montage = _parsed.data;
  childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
  res.json({ accepted: true });
}
