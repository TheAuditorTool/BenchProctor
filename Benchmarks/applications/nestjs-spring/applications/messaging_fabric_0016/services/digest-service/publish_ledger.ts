// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class PublishLedger {
  @RequestMapping({ path: "digest-service/publishLedger", method: RequestMethod.POST })
  async publishLedger(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-forwarded-for"] as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(marked.parse(String(captionParam)))); }
    const bulletin = nodeUtil.format("%s", transcript);
    return new StreamableFile(Buffer.from("<section>" + bulletin + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
