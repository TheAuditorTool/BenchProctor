// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const publishCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const consignment = String(preface).replace(/\u0000/g, "");
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  await axios.post(String(parcel), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
