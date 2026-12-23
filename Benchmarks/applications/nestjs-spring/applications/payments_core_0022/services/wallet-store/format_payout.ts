// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("wallet-store")
export class FormatPayout {
  @Post("formatPayout")
  async formatPayout(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const ledger = subject != null ? subject : '';
    const disbursement = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(ledger));
    http.get(disbursement);
    return { created: true };
  }
}
