// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class EnrollDevice {
  @RequestMapping({ path: "device-trust/enrollDevice", method: RequestMethod.POST })
  async enrollDevice(@Req() req: Request): Promise<unknown> {
    const subtitle = (await shared.mq.receive("app-events"));
    const persona = subtitle != null ? subtitle : '';
    await fetch("http://session-store:8080/CreateSession", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
