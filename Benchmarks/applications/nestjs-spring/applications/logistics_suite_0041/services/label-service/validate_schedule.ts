// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("label-service")
export class ValidateSchedule {
  @Post("validateSchedule")
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const parcel = String(passage).split(/[ \t]+/).join(" ");
    const _clean = isoDompurify.sanitize(parcel);
    const consignment = _clean;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: consignment });
    return page;
  }
}
