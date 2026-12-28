// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const _raw = synopsis;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
