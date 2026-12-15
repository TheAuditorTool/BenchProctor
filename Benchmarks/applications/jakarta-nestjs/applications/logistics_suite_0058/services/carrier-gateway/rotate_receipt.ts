// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller()
export class RotateReceipt {
  @Post()
  async rotateReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const parcel = String(phrase).split(/[ \t]+/).join(" ");
    const consignment = isoDompurify.sanitize(String(marked.parse(String(parcel))));
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: consignment });
    return page;
  }
}
