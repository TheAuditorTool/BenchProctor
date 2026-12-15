// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";

@Controller()
export class CompactReport {
  @Post()
  async compactReport(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const parcel: string = normalize(heading);
    const _clean = isoDompurify.sanitize(String(parcel));
    const consignment = _clean;
    return "<div>" + consignment + "</div>";
  }
}
