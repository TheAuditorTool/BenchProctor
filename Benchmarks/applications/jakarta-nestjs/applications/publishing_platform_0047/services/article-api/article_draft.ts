// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class DraftArticle {
  @RequestMapping({ path: "article-api/draftArticle", method: RequestMethod.POST })
  async draftArticle(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    return new StreamableFile(Buffer.from("<section>" + excerpt + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
