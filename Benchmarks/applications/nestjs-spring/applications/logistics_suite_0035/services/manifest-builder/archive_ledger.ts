// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import Ajv from "ajv";

@Controller("manifest-builder")
export class ArchiveLedger {
  @RequestMapping({ path: "archiveLedger", method: RequestMethod.POST })
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const parcel = `${phrase}`;
    const consignment = shared.sanitizeHtml(parcel);
    return new StreamableFile(Buffer.from("<section>" + consignment + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
