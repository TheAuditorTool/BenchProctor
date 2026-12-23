// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const closeRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(userInput));
  const partSheet = { method: "get", url: String(segment), timeout: 5000, maxRedirects: 0 };
  await axios.request(partSheet);
  res.json({ accepted: true });
}
