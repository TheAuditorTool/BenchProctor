// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import Handlebars from "handlebars";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const backorder = nodeUtil.format("%s", paragraph);
  const voucher = shared.renderMarkdown(backorder);
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: voucher });
  res.send(page);
}
