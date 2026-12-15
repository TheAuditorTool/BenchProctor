// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Handlebars from "handlebars";

@Controller("manifest-builder")
export class CompactReport {
  @Post("compactReport")
  async compactReport(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["user-agent"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const transform = (v: string): string => v.trim();
    const parcel: string = transform(heading);
    const consignment = isoDompurify.sanitize(String(marked.parse(String(parcel))));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
    return page;
  }
}
