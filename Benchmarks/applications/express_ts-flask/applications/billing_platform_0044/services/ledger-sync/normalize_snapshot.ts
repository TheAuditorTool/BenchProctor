// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const normalizeSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(paragraph));
  await fetch(String(dunning), { redirect: "manual" });
  res.json({ accepted: true });
}
