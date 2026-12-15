// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class ComputeTax {
  @Post()
  async computeTax(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const arrears = _requestDoc.value;
    return new StreamableFile(Buffer.from("<section>" + arrears + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
