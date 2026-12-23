// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "release-api", scope: Scope.DEFAULT })
export class AuditThreshold {
  @Post("auditThreshold")
  async auditThreshold(@Req() req: Request): Promise<unknown> {
    const heading = (await shared.mq.receive("app-events"));
    const transcript = String(heading).split(",").map((part) => part.trim()).join(",");
    nodeSerialize.unserialize(transcript);
    return { created: true };
  }
}
