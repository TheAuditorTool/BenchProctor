// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";

@Controller("asset-library")
export class FetchRevision {
  @Post("fetchRevision")
  async fetchRevision(@Req() req: Request): Promise<unknown> {
    const subject = (req.body as string) || "";
    const byline = new TextDecoder("utf-8").decode(Buffer.from(subject, "utf-8"));
    const addendum = byline.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return new StreamableFile(Buffer.from("<section>" + addendum + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
