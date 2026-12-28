// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const rateContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const layoutParam = String(req.query.layout ?? "index.html");
  let chunk = "";
  try { chunk = fs.realpathSync(path.resolve("/var/app/data", layoutParam)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!chunk.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(chunk) ? "custom" : "standard");
  const data = `${userInput}`;
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}
