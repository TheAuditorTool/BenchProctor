// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class TrackPresence {
  @Post("trackPresence")
  @UseGuards(AuthGuard)
  async trackPresence(@Req() req: Request): Promise<unknown> {
    const remark = (req.body.payload as string) || "";
    const headline = `${remark}`;
    await fetch("http://share-service:8080/GrantShare", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: headline})});
    return { created: true };
  }
}
