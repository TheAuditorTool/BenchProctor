// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as joi from "joi";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class VerifyToken {
  @Post("verifyToken")
  async verifyToken(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const [persona] = String(passage).split(',');
    const excerpt = isoDompurify.sanitize(String(marked.parse(String(persona))));
    return new StreamableFile(Buffer.from("<section>" + excerpt + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
