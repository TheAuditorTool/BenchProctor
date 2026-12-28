// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";

@Controller("syndication-feed")
export class PublishProfile {
  @RequestMapping({ path: "publishProfile", method: RequestMethod.POST })
  async publishProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const preface = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const transform = (v: string): string => v.trim();
    const byline: string = transform(preface);
    const addendum = isoDompurify.sanitize(String(byline));
    return "<div>" + addendum + "</div>";
  }
}
