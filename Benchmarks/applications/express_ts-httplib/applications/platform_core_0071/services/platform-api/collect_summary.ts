// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

export const collectSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  const persona = `${headline}`;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(persona);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const handshake = _parsed.data;
  childProcess.exec("echo " + handshake, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
