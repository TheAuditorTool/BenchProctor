// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const buildWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(excerpt));
  await axios.post(String(paragraph), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
