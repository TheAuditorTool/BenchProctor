// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import axios from "axios";

export const detailReceipts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
  const item = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.create({ baseURL: String(item), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
