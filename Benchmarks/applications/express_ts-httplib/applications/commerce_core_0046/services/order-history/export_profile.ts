// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(transcript));
  const voucher = chunks.join("");
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(voucher));
  http.get(backorder);
  res.json({ accepted: true });
}
