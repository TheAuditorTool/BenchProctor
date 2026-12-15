// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("recovery-service")
export class StartRecovery {
  @RequestMapping({ path: "startRecovery", method: RequestMethod.POST })
  async startRecovery(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.headers.authorization as string) || "";
    const persona = `${excerpt}`;
    await fetch("http://mfa-service:8080/VerifyMfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
