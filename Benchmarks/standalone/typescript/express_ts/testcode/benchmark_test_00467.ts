// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const closeOrders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = Buffer.from(userInput, "base64").toString();
  res.send("<div>" + data + "</div>");
}

export default closeOrders;
