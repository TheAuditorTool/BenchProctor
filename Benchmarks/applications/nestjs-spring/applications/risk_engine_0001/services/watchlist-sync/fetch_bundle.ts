// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller({ path: "watchlist-sync", scope: Scope.DEFAULT })
export class FetchBundle {
  @Post("fetchBundle")
  async fetchBundle(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers["x-forwarded-host"] as string) || "";
    const payload = { raw: heading, get value() { return String(this.raw).normalize("NFC"); } };
    const grievance = payload.value;
    nodeSerialize.unserialize(grievance);
    return { created: true };
  }
}
