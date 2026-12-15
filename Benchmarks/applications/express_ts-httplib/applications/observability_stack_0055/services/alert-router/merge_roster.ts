// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const gauge = notice != null ? notice : '';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(gauge);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const cohort = _parsed.data;
  childProcess.execSync("echo " + cohort);
  res.json({ accepted: true });
}
