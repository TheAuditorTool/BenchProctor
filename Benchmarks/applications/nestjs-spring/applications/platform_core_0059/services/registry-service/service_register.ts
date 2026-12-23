// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RegisterService {
  @RequestMapping({ path: "registry-service/registerService/:id", method: RequestMethod.POST })
  async registerService(@Req() req: Request): Promise<unknown> {
    const summary = (req.params.id as string) || "";
    const received = { value: String(summary), receivedAt: Date.now() };
    const { value: handshake } = received;
    await fetch("http://secret-broker:8080/FetchSecret", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({platform_payload: handshake})});
    return { created: true };
  }
}
