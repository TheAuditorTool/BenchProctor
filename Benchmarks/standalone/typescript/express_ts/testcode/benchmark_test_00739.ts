// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const cancelSuppliers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const detail = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = detail.value;
  const portionExtent = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(portionExtent);
  res.json({ accepted: true });
}

export default cancelSuppliers;
