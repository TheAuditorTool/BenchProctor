// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class LoadRecord {
  @Post()
  async loadRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const summary = _requestDoc.value;
    const payload = { raw: summary, get value() { return String(this.raw).normalize("NFC"); } };
    const addendum = payload.value;
    const outbound = { method: "get", url: String(addendum), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
