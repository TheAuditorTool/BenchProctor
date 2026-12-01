// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("environment-registry")
export class FetchRecord {
  @Post("fetchRecord")
  async fetchRecord(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers.authorization as string) || "";
    const citation = Buffer.from(synopsis, "hex").toString();
    const preface = isoDompurify.sanitize(marked.parse(citation) as string);
    return "<div>" + preface + "</div>";
  }
}
