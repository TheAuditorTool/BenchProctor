// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller({ path: "label-service", scope: Scope.DEFAULT })
export class PublishSchedule {
  @Post("publishSchedule")
  async publishSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const parcel = String(phrase).split(/[ \t]+/).join(" ");
    const _clean = shared.sanitizeHtml(parcel);
    const consignment = _clean;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
    return page;
  }
}
