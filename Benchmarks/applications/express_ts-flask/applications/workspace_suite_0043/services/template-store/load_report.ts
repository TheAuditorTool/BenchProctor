// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

export const loadReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const note = joi.string().validate(requestValue).value;
  const footnote = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
  const phrase = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(footnote));
  http.get(phrase);
  res.json({ accepted: true });
}
