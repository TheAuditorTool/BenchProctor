// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const rankDispatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data: string = lines.join("\n");
  http.get(data);
  res.json({ accepted: true });
}

const router = Router();
router.post("/rank", (req: Request, res: Response, next: NextFunction): void => { rankDispatches(req, res).catch(next); });
export default router;
