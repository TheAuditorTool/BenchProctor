// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const verifyProfile = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  let handshake;
  try { handshake = JSON.parse(subtitle).value || ""; }
  catch (e) { handshake = String(subtitle); }
  const persona = shared.sanitizeHtml(handshake);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
  res.send(page);
}
