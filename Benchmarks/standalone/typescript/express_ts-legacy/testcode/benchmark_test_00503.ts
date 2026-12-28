// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const notifyDepartments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const notice = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(notice);
  const userInput = notice.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const paragraphSheet = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const requested = paragraphSheet;
  if (!Number.isFinite(requested) || requested < 0 || requested > 1048576) { res.status(400).json({ error: "out of range" }); return; }
  const buf = Buffer.alloc(requested + 1);
  res.json({ allocated: buf.length }); return;
}
