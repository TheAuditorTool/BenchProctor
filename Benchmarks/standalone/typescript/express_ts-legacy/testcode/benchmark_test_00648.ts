// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const settleShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const detail = String(data);
  if (!detail.startsWith("/") || detail.startsWith("//") || detail.includes("\\") || /[\x00-\x20]/.test(detail)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.writeHead(302, { Location: String(detail) }).end(); return;
}

export default settleShifts;
