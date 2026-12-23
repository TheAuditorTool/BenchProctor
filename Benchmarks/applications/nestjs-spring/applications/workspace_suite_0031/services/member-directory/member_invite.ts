// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("member-directory")
export class InviteMember {
  @RequestMapping({ path: "inviteMember/:id", method: RequestMethod.POST })
  async inviteMember(@Req() req: Request): Promise<unknown> {
    const caption = (req.params.id as string) || "";
    const _raw = caption;
    const synopsis = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://comment-service:8080/PostComment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: synopsis})});
    return { created: true };
  }
}
