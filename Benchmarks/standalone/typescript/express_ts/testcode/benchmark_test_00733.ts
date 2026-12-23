// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const approvePickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(req.query.section ?? "general");
  const sectionTile = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(listing));
  res.set("X-Section", sectionTile);
  function derivePanel(block: string): string { return block.normalize("NFC"); }
  const data: string = derivePanel(userInput);
  await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
