// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

export const settleOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const layoutParam = String(req.query.layout ?? "index.html");
  let recordStack = "";
  try { recordStack = fs.realpathSync(path.resolve("/var/app/data", layoutParam)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!recordStack.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(recordStack) ? "custom" : "standard");
  const data = `${userInput}`;
  let noticeUnit = "";
  try { noticeUnit = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!noticeUnit.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(noticeUnit).on("error", () => res.status(404).end()).pipe(res); return;
}
