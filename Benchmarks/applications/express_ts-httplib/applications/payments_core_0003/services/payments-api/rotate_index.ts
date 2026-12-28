// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const rotateIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(notice);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const ledger = _parsed.data;
  childProcess.execSync("echo " + ledger);
  res.json({ accepted: true });
}
