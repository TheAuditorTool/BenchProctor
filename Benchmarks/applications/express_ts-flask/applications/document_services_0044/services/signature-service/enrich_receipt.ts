// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const enrichReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  let dossier;
  try { dossier = JSON.parse(phrase).value || ""; }
  catch (e) { dossier = String(phrase); }
  childProcess.execFile("ls", ["-l", "--", String(dossier)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
