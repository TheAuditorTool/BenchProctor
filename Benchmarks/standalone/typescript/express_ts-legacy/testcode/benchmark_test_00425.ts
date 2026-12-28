// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

const activateReviews = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.topic ?? "start");
  const summaryRow = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(excerpt));
  res.set("X-Topic", summaryRow);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const textPiece = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(textPiece);
  res.json({ accepted: true });
}

export default activateReviews;
