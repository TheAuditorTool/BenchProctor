// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class PublishManifest {
  @Post()
  async publishManifest(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["x-forwarded-for"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const memo = String(citation).split(/[ \t]+/).join(" ");
    const subtitle = isoDompurify.sanitize(String(marked.parse(String(memo))));
    return "<div>" + subtitle + "</div>";
  }
}
