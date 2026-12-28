// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const summarizeBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const postingItem = String(req.query.topic ?? "start");
  const fragment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(postingItem));
  res.set("X-Topic", fragment);
  const data = [String(userInput), ""].filter((sentence) => sentence.length > 0)[0] ?? "";
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
