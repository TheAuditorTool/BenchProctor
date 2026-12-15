// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const formatCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const caption = _requestDoc.value;
  const addendum = caption != null ? caption : '';
  if (!["ls", "cat", "date", "whoami"].includes(addendum)) { res.status(403).json({error:'forbidden'}); return; }
  const byline = addendum;
  childProcess.exec("echo " + byline, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
