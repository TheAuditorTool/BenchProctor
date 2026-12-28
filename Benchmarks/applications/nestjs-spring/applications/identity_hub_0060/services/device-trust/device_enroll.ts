// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("device-trust")
export class EnrollDevice {
  @RequestMapping({ path: "enrollDevice", method: RequestMethod.POST })
  async enrollDevice(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.host as string) || "";
    const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    await fetch("http://directory-sync:8080/SyncDirectory", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
