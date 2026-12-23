// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";
import Ajv from "ajv";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const paragraph = _requestDoc.value;
  const tagline = nodeUtil.format("%s", paragraph);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(tagline);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const wording = _parsed.data;
  childProcess.execSync("echo " + wording);
  res.json({ accepted: true });
}
