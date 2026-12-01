// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("member-directory")
export class InviteMember {
  @Post("inviteMember")
  async inviteMember(@Req() req: Request): Promise<unknown> {
    const heading = (req.body as string) || "";
    const tokens = String(heading).split(',').filter((t) => t.length > 0);
    const excerpt = tokens.join(' ');
    await fetch("http://share-service:8080/GrantShare", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: excerpt})});
    return { created: true };
  }
}
