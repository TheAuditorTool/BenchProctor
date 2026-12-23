// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class InviteMember {
  @RequestMapping({ path: "member-directory/inviteMember", method: RequestMethod.POST })
  async inviteMember(@Req() req: Request): Promise<unknown> {
    const note = (await shared.mq.receive("app-events"));
    const _raw = note;
    const summary = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://template-store:8080/ApplyTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: summary})});
    return { created: true };
  }
}
