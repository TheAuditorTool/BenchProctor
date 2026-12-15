// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class CreateSession {
  @RequestMapping({ path: "session-store/createSession", method: RequestMethod.POST })
  async createSession(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.host as string) || "";
    const _input = String(subtitle);
    let persona;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': persona = _input.normalize('NFC'); break;
      default: persona = _input; break;
    }
    await fetch("http://consent-registry:8080/RecordConsent", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
