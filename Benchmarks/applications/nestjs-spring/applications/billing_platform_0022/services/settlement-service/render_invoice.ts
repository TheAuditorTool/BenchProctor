// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller("settlement-service")
export class RenderInvoice {
  @Post("renderInvoice")
  async renderInvoice(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    const payload = { raw: memo, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    await fetch(String(remittance), { redirect: "manual" });
    return { created: true };
  }
}
