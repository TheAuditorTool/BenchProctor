// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const publishAsset = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const rendition: string = normalize(passage);
  if (!/^[a-zA-Z0-9_.%]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
