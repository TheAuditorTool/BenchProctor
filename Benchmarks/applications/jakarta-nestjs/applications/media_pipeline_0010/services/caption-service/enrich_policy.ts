// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class EnrichPolicy {
  @Post()
  async enrichPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
    const rendition = payload.value;
    await fetch(String(rendition), { redirect: "manual" });
    return { created: true };
  }
}
