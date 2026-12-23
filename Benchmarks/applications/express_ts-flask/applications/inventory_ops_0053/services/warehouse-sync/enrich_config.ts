// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const enrichConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const preface = joi.string().validate(requestValue).value;
  let backorder;
  try { backorder = JSON.parse(preface).value || preface; }
  catch (e) { backorder = preface; }
  const restock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  await axios.post(String(restock), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
