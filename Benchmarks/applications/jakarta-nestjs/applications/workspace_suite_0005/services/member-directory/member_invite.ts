// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("member-directory")
export class InviteMember {
  @Post("inviteMember")
  async inviteMember(@Req() req: Request): Promise<unknown> {
    const heading = req.body.workspace_payload || "";
    http.get(heading);
    return { created: true };
  }
}
