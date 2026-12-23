// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

const assignParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(remark)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", remark);
  const fragmentBatch: string[] = [];
  fragmentBatch.push(String(userInput));
  const data = fragmentBatch.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}

export default assignParcels;
