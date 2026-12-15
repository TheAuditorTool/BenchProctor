// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class RotateSchedule {
  @Post()
  async rotateSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const consignment: string = normalize(phrase);
    const parcel = isoDompurify.sanitize(String(marked.parse(String(consignment))));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
    return page;
  }
}
