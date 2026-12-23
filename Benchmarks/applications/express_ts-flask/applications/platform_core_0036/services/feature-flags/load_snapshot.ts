// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const loadSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const handshake = String(blurb).split(/[ \t]+/).join(" ");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + handshake], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
