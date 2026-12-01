// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("workspace-api")
export class OpenWorkspace {
  @Post("openWorkspace")
  async openWorkspace(@Req() req: Request): Promise<unknown> {
    const citation = (req.query.id as string) || "";
    const transform = (v: string): string => v.trim();
    const snippet: string = transform(citation);
    await fetch("http://member-directory:8080/InviteMember", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: snippet})});
    return { created: true };
  }
}
