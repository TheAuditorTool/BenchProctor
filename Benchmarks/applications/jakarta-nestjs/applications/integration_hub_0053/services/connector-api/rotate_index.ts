// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

@Controller("connector-api")
export class RotateIndex {
  @Post("rotateIndex")
  async rotateIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(wording);
    const footnote = shared.renderMarkdown(handshake);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(footnote)) });
    return page;
  }
}
