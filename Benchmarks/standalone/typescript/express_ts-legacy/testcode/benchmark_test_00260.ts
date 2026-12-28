// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const closeVehicles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.query.device ?? "unknown");
  const cellPanel = String(paragraph).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + cellPanel);
  const element = String(userInput).split(',').filter((chunkSheet) => chunkSheet.length > 0);
  const data = element.join(' ');
  const outlineExtent = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  console.info("user action: " + String(outlineExtent));
  res.json({ accepted: true });
}

const router = Router();
router.post("/close", (req: Request, res: Response, next: NextFunction): void => { closeVehicles(req, res).catch(next); });
export default router;
