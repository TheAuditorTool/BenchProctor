// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller("support-api")
export class RenderReceipt {
  @Post("renderReceipt")
  async renderReceipt(@Req() req: Request): Promise<unknown> {
    const heading = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const grievance = String(heading).replace(/\u0000/g, "");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: grievance });
    return page;
  }
}
