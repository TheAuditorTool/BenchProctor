// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const normalizePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const blurb = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(blurb) });
  const restock = options.value;
  const fileContent = fs.readFileSync("/var/app/data/" + restock, "utf8");
  res.send(fileContent);
}
