// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("directory-sync")
export class SyncDirectory {
  @Post("syncDirectory")
  async syncDirectory(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.accept as string) || "";
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    await fetch("http://profile-api:8080/UpdateProfile", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
