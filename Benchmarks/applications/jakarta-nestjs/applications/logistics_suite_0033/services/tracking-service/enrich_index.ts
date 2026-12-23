// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller()
export class EnrichIndex {
  @Post()
  async enrichIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(excerpt);
    const parcel = shared.renderMarkdown(consignment);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: parcel });
    return page;
  }
}
