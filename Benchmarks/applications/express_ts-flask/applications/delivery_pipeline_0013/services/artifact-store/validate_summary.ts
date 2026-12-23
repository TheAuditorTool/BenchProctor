// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const validateSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const subject: string = transform(caption);
  const tagline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(subject));
  http.get(tagline);
  res.json({ accepted: true });
}
