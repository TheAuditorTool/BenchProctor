// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const tallyListings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const tile = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(tile);
  const userInput = tile.value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const sheetPanel = parseFloat(String(data));
  req.app.locals.announcement = String(sheetPanel);
  res.json({ accepted: true });
}
