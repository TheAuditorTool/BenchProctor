// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

const tallyAssets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(req.query.skin ?? "config.json");
  const cellBlock = "/var/app/data/" + path.basename(text);
  res.set("X-Skin", fs.existsSync(cellBlock) ? "custom" : "standard");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + userInput);
  res.json({ accepted: true });
}

export default tallyAssets;
