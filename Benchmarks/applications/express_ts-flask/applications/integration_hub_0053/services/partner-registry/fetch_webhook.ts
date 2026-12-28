// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";
import * as joi from "joi";

export const fetchWebhook = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const handshake = nodeUtil.format("%s", wording);
  const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  http.get(footnote);
  res.json({ accepted: true });
}
