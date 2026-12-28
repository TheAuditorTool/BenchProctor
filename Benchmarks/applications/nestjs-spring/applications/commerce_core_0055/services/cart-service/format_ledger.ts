// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "cart-service", scope: Scope.DEFAULT })
export class FormatLedger {
  @Post("formatLedger")
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(transcript) });
    const backorder = options.value;
    const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
    await fetch(String(voucher), { redirect: "manual" });
    return { created: true };
  }
}
