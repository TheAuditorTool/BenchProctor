// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const resolveSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const subtitle = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subtitle);
  if (!["ls", "cat", "date", "whoami"].includes(persona)) { res.status(403).json({error:'forbidden'}); return; }
  const excerpt = persona;
  childProcess.exec("echo " + excerpt, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
