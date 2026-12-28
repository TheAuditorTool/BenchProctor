// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

export const resumeUnits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const headingBlock = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(headingBlock))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", headingBlock);
  const data = decodeURIComponent(userInput);
  const excerptPanel = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(excerptPanel)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}
