// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

const approveMemberships = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const titleColumn = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(titleColumn))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", titleColumn);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (streamIssue) { data = String(userInput); }
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  res.json({ status: "ok" });
}

export default approveMemberships;
