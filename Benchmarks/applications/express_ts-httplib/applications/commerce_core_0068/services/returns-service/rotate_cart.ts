// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const rotateCart = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const citation = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(citation);
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  await axios.post(String(voucher), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
