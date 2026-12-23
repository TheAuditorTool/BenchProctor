// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const reopenSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const snapshot = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = snapshot;
  const summaryPage = new URLSearchParams(String(data)).get("token");
  if (summaryPage !== null) {
    const token = summaryPage.trim();
    res.json({ token }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ accepted: true });
}

export default reopenSubscriptions;
