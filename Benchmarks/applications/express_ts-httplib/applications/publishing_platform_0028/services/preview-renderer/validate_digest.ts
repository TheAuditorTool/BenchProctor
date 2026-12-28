// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const validateDigest = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await shared.mq.receive("app-events"));
  let byline;
  try { byline = JSON.parse(phrase).value || ""; }
  catch (e) { byline = String(phrase); }
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  await axios.create({ baseURL: String(addendum), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
