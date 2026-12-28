// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const reviewDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  function arrangeItem(block: string): string { return block.normalize("NFC"); }
  const data: string = arrangeItem(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}
