// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class ArchiveCheckpoint {
  @Post()
  async archiveCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const consignment = Buffer.from(excerpt, "hex").toString();
    const parcel = shared.renderMarkdown(consignment);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
    return page;
  }
}
