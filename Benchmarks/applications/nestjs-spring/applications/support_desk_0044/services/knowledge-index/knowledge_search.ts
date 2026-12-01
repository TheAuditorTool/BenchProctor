// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("knowledge-index")
export class SearchKnowledge {
  @Post("searchKnowledge")
  async searchKnowledge(@Req() req: Request): Promise<unknown> {
    const citation = (req.body.field as string) || "";
    const _raw = citation;
    const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://macro-service:8080/ApplyMacro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
    return { created: true };
  }
}
