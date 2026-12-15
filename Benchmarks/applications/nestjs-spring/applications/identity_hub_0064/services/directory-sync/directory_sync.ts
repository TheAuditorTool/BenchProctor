// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class SyncDirectory {
  @Post("syncDirectory")
  async syncDirectory(@Req() req: Request): Promise<unknown> {
    const passage = process.env.IDENTITY_INPUT_0064 || "";
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    await fetch("http://consent-registry:8080/RecordConsent", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
