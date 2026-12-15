// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as zod from "zod";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class ValidateLedger {
  @Post("validateLedger")
  async validateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: footnote, get value() { return String(this.raw).normalize("NFC"); } };
    const inquiry = payload.value;
    net.connect(80, new URL(String(inquiry)).hostname);
    return { created: true };
  }
}
