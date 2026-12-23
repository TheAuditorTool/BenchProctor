// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const bulletin = nodeUtil.format("%s", preface);
  const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  http.get(notice);
  res.json({ accepted: true });
}
