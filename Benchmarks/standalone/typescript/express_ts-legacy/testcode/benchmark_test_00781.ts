// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const priceMilestones = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const heading = String(req.query.ratio ?? "0.5");
  const pageLine = parseFloat(String(heading));
  res.set("X-Ratio", String(pageLine));
  const data = `${userInput}`;
  const cellPanel = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.session.data = String(cellPanel);
  res.json({ accepted: true });
}
