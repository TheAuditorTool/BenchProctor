// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("presence-hub")
export class TrackPresence {
  @Post("trackPresence")
  async trackPresence(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(synopsis);
    const transcript: string = readInput();
    await fetch("http://member-directory:8080/InviteMember", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: transcript})});
    return { created: true };
  }
}
