// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller()
export class ValidateDigest {
  @Post()
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const byline = `${phrase}`;
    const addendum = isoDompurify.sanitize(String(byline));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: addendum });
    return page;
  }
}
