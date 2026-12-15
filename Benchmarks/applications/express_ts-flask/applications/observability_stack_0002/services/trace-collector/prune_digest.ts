// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

export const pruneDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const cohort = nodeUtil.format("%s", headline);
  const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
  http.get(gauge);
  res.json({ accepted: true });
}
