// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const rateWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(userInput);
  const excerptBatch = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
  if (excerptBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = excerptBatch.payload;
  res.setHeader("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.json({ accepted: true });
}
