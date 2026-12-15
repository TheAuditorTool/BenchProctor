// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const citation = snippet;
  childProcess.spawn("echo " + citation, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
