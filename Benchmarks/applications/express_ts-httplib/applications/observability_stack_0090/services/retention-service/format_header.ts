// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as joi from "joi";

export const formatHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const cohort = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
  http.get(cohort);
  res.json({ accepted: true });
}
