// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("wallet-store")
export class CreditWallet {
  @Post("creditWallet")
  async creditWallet(@Req() req: Request): Promise<unknown> {
    const subject = process.env.PAYMENTS_INPUT_0022 || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subject).split("\n").forEach(collect);
    const ledger: string = lines.join("\n");
    await fetch("http://dispute-service:8080/OpenDispute", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: ledger})});
    return { created: true };
  }
}
