// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const compactConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(subtitle));
  const grievance = chunks.join("");
  const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  await axios.create({ baseURL: String(verdict), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
