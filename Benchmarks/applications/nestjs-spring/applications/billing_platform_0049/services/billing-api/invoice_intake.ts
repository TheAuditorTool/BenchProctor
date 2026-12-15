// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class SubmitInvoice {
  @Post()
  async submitInvoice(@Req() req: Request): Promise<unknown> {
    const citation = (req.body?.field as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const dunning: string = normalize(citation);
    await fetch("http://dunning-service:8080/SendDunningNotice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
    return { created: true };
  }
}
