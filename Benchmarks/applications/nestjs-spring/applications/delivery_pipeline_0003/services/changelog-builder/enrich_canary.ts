// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller({ path: "changelog-builder", scope: Scope.DEFAULT })
export class EnrichCanary {
  @Post("enrichCanary")
  async enrichCanary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const caption = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const headline = `${caption}`;
    const notice = isoDompurify.sanitize(String(marked.parse(String(headline))));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: notice });
    return page;
  }
}
