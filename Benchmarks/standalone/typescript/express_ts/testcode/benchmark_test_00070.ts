// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

export const unlockTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const caption = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(caption);
  const userInput = caption.value;
  const data = userInput != null ? userInput : '';
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}
