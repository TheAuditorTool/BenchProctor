// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const mergePolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const cohort = [String(heading), ""].filter((item) => item.length > 0)[0] ?? "";
  const gauge = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(cohort));
  await axios.post(String(gauge), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
