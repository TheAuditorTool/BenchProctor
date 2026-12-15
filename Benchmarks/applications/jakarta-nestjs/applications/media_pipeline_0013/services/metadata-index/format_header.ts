// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class FormatHeader {
  @RequestMapping({ path: "metadata-index/formatHeader", method: RequestMethod.POST })
  async formatHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    const montage = String(synopsis).split(/[ \t]+/).join(" ");
    return new StreamableFile(Buffer.from("<section>" + montage + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
