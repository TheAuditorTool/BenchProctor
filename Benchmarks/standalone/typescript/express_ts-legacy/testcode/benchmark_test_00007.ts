// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const suspendLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(shared.renderMarkdown(caption)); return; }
  const data = nodeUtil.format("%s", userInput);
  const processed = shared.renderMarkdown(data);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}
