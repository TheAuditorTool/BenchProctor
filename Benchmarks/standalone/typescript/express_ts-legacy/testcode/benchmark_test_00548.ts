// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const priceChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}
