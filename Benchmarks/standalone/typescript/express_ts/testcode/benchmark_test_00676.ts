// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const notifyBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const cell = new Map([["value", String(userInput)]]);
  const data = cell.get("value") ?? "";
  const topicColumn = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const item = { method: "get", url: String(topicColumn), timeout: 5000, maxRedirects: 0 };
  await axios.request(item);
  res.json({ accepted: true });
}
