// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const detailPrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const sample = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sample);
  const userInput = sample.value;
  const segmentGroup = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(segmentGroup))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", segmentGroup);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}
