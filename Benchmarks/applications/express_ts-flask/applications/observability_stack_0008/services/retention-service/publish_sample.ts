// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const publishSample = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const preface = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const gauge: string = lines.join("\n");
  childProcess.execFile("echo", [String(gauge)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
