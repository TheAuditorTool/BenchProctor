// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("mandate-registry")
export class RegisterMandate {
  @RequestMapping({ path: "registerMandate", method: RequestMethod.POST })
  async registerMandate(@Req() req: Request): Promise<unknown> {
    const transcript = (await shared.mq.receive("app-events"));
    const tokens = String(transcript).split(',').filter((t) => t.length > 0);
    const disbursement = tokens.join(' ');
    await fetch("http://wallet-store:8080/CreditWallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: disbursement})});
    return { created: true };
  }
}
