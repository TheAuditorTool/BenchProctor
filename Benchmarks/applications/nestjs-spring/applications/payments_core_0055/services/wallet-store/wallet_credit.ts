// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller("wallet-store")
export class CreditWallet {
  @Post("creditWallet")
  @UseGuards(AuthGuard)
  async creditWallet(@Req() req: Request): Promise<unknown> {
    const remark = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(remark).split(',')) { if (token !== '') { parts.push(token); } }
    const remittance: string = parts.join(',');
    await fetch("http://mandate-registry:8080/RegisterMandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
    return { created: true };
  }
}
