// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const verifyStream = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const remark = _requestDoc.value;
  const _raw = remark;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.spawnSync("sh", { input: "ls -l " + montage, encoding: "utf8" });
  res.json({ accepted: true });
}
