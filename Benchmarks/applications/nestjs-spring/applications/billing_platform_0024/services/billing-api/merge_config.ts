// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as joi from "joi";

@Controller()
export class MergeConfig {
  @Post()
  async mergeConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const quotation = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(quotation);
    const dunning = isoDompurify.sanitize(String(marked.parse(String(remittance))));
    return new StreamableFile(Buffer.from("<section>" + dunning + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
