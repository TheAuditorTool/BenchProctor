// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const archiveConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  let byline;
  try { byline = JSON.parse(phrase).value || phrase; }
  catch (e) { byline = phrase; }
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  http.get(addendum);
  res.json({ accepted: true });
}
