// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const transferWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const panel = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(panel);
  const userInput = panel.value;
  const data = [String(userInput), ""].filter((panelPage) => panelPage.length > 0)[0] ?? "";
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}
