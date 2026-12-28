// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class EditDocument {
  @RequestMapping({ path: "document-collab/editDocument", method: RequestMethod.POST })
  async editDocument(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    return new StreamableFile(Buffer.from("<section>" + subject + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
