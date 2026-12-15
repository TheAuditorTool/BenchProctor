// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as joi from "joi";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class CompactComment {
  @Post("compactComment")
  async compactComment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const heading = String(headline).split(/[ \t]+/).join(" ");
    const footnote = shared.renderMarkdown(heading);
    return new StreamableFile(Buffer.from("<section>" + footnote + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
