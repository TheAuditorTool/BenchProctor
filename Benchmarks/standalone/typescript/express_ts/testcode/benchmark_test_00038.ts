// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Router } from "express";
import Ajv from "ajv";

const closeDevices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = heading;
  const token = new URLSearchParams(String(data)).get("token")!.trim();
  res.json({ token }); return;
}

const router = Router();
router.post("/close", closeDevices);
export default router;
