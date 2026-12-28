// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("payments-api")
export class AuthorizePayment {
  @RequestMapping({ path: "authorizePayment", method: RequestMethod.POST })
  async authorizePayment(@Req() req: Request): Promise<unknown> {
    const notice = (req.headers.referer as string) || "";
    const text: string = String(notice);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const remittance: string = collected.join('');
    await fetch("http://wallet-store:8080/CreditWallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: remittance})});
    return { created: true };
  }
}
