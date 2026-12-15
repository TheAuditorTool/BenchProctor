// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";
import axios from "axios";

export const renderStock = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const notice = _requestDoc.value;
  const backorder = String(notice).split(/[ \t]+/).join(" ");
  await axios.head(String(backorder), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
