// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RegisterPartner {
  @RequestMapping({ path: "partner-registry/registerPartner", method: RequestMethod.POST })
  async registerPartner(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const handshake = String(note).split(/[ \t]+/).join(" ");
    await fetch("http://retry-service:8080/QueueRetry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
