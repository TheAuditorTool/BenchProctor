// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const restoreVenues = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const element = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(element);
  const userInput = element.value;
  const data = [String(userInput), ""].filter((captionEntry) => captionEntry.length > 0)[0] ?? "";
  const quantities = String(data).split(",").map(Number);
  if (quantities.length > 100 || quantities.some((quantity) => !Number.isInteger(quantity) || quantity < 0 || quantity > 10000)) { res.status(400).json({ error: "quantity out of range" }); return; }
  const total = quantities.reduce((sum, quantity) => sum + quantity, 0);
  res.json({ total }); return;
}

export default restoreVenues;
