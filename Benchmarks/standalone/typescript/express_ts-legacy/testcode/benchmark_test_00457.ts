// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const mergeForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.topic ?? "start");
  const passageLot = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(memo));
  res.set("X-Topic", passageLot);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const excerpt = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(excerpt);
  res.json({ accepted: true });
}
