// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const restock: string = parts.join(',');
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  http.get(backorder);
  res.json({ accepted: true });
}
