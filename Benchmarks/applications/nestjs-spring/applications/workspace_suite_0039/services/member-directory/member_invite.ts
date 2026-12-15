// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("member-directory")
export class InviteMember {
  @Post("inviteMember")
  async inviteMember(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers["user-agent"] as string) || "";
    const heading = `${headline}`;
    await fetch("http://presence-hub:8080/TrackPresence", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: heading})});
    return { created: true };
  }
}
