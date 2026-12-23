// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const rankEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const chunk = dgram.createSocket("udp4");
  chunk.send("ping", 514, new URL(String(data)).hostname, () => chunk.close());
  res.json({ accepted: true });
}

const router = Router();
router.post("/rank", (req: Request, res: Response, next: NextFunction): void => { rankEvents(req, res).catch(next); });
export default router;
