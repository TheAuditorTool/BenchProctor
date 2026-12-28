// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const validateReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const wording = _requestDoc.value;
  const remittance = (/^([\s\S]*)$/.exec(String(wording)) as RegExpExecArray)[1];
  const dunning = "/var/app/data/" + path.basename(remittance);
  const fileContent = fs.readFileSync(dunning, "utf8");
  res.send(fileContent);
}
