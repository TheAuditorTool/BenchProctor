// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class DeclareCustoms {
  @Post()
  async declareCustoms(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const outbound = { method: "get", url: String(note), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
