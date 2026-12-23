// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import Handlebars from "handlebars";

@Controller({ path: "dunning-service", scope: Scope.DEFAULT })
export class VerifyProfile {
  @Post("verifyProfile/:id")
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const subject = (req.params.id as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const arrears = decodeURIComponent(subject);
    const dunning = isoDompurify.sanitize(String(arrears));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dunning });
    return page;
  }
}
