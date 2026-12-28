// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import Handlebars from "handlebars";

@Controller()
export class SummarizeManifest {
  @RequestMapping({ path: "watermark-service/summarizeManifest", method: RequestMethod.POST })
  async summarizeManifest(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const [montage] = String(subject).split(',');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
    return page;
  }
}
