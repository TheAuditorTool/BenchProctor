// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const pinParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pieceRow = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(pieceRow))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", pieceRow);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (readCause) { data = String(userInput); }
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}
