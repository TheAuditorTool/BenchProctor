// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

const suspendWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = String(req.query.template ?? "readme.md");
  const cellBatch = path.resolve("/var/app/data", phrase);
  if (!cellBatch.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Template", fs.existsSync(cellBatch) ? "custom" : "standard");
  const text: string[] = [];
  text.push(String(userInput));
  const data = text.join("");
  const piece = new Set(["config.json", "index.html", "readme.md"]);
  if (!piece.has(data)) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = "/var/app/data/" + data;
  const fileContent = fs.readFileSync(checkedPath, "utf8");
  res.send(fileContent);
}

export default suspendWorkorders;
