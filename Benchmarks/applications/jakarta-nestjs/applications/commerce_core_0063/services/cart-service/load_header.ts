// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import Ajv from "ajv";

@Controller()
export class LoadHeader {
  @RequestMapping({ path: "cart-service/loadHeader", method: RequestMethod.POST })
  async loadHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const transform = (v: string): string => v.trim();
    const voucher: string = transform(snippet);
    const _clean = isoDompurify.sanitize(String(voucher));
    const backorder = _clean;
    return new StreamableFile(Buffer.from("<section>" + backorder + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
