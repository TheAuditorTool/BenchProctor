// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class MintToken {
  @RequestMapping({ path: "token-service/mintToken", method: RequestMethod.POST })
  async mintToken(@Req() req: Request): Promise<unknown> {
    const tagline = (req.body as string) || "";
    const tokens = String(tagline).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    await fetch("http://device-trust:8080/EnrollDevice", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
