// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const publishSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const headline = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const cohort: string = normalize(headline);
  childProcess.execFile("echo", [String(cohort)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
