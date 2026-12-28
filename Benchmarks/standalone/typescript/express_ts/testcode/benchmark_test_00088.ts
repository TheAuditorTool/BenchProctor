// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import { Router } from "express";

const rankDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  function tidyLine(element: string): string { return element.normalize("NFC"); }
  const data: string = tidyLine(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  res.send(page);
}

const router = Router();
router.post("/rank", rankDiscounts);
export default router;
