// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

@Controller()
export class BuildSchedule {
  @Post()
  async buildSchedule(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-forwarded-for"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const voucher: string = normalize(transcript);
    const backorder = shared.renderMarkdown(voucher);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: backorder });
    return page;
  }
}
