// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import Handlebars from "handlebars";

@Controller("manifest-builder")
export class AnnotateDigest {
  @Post("annotateDigest")
  async annotateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const tokens = String(heading).split(',').filter((t) => t.length > 0);
    const parcel = tokens.join(' ');
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
    return page;
  }
}
