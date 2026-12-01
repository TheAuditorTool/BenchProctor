// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("rate-shopper")
export class FetchSummary {
  @Post("fetchSummary")
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const passage = (req.body as string) || "";
    const parcel = passage != null ? passage : '';
    fs.writeFileSync("/var/uploads/" + parcel, "data");
    return { created: true };
  }
}
