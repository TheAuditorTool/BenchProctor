// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import axios from "axios";

export const compactConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const montage = nodeUtil.format("%s", remark);
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  await axios.create({ baseURL: String(rendition), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
