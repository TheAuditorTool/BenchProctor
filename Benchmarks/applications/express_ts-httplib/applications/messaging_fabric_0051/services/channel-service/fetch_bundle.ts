// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const fetchBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin: string = parts.join(',');
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  http.get(summary);
  res.json({ accepted: true });
}
