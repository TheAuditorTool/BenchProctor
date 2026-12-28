// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const detailSeasons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const clause: string = String(userInput);
  const listingExtent: string[] = [];
  let memo = 0;
  while (memo < clause.length) { listingExtent.push(clause.slice(memo, memo + 4096)); memo += 4096; }
  const data: string = listingExtent.join('');
  const pieceEntry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.create({ baseURL: String(pieceEntry), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
