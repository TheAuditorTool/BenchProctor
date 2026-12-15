// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as joi from "joi";

@Controller("customs-service")
export class CollectRoster {
  @RequestMapping({ path: "collectRoster", method: RequestMethod.POST })
  async collectRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const parcel = String(tagline).split(/[ \t]+/).join(" ");
    const _clean = isoDompurify.sanitize(String(parcel));
    const consignment = _clean;
    return new StreamableFile(Buffer.from("<section>" + consignment + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
