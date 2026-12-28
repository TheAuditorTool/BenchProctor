// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const normalizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const passage = _requestDoc.value;
  const persona = (/^([\s\S]*)$/.exec(String(passage)) as RegExpExecArray)[1];
  const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
  res.send(fileContent);
}
