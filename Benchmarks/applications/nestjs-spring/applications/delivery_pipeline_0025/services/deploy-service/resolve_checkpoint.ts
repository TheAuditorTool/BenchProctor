// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("deploy-service")
export class ResolveCheckpoint {
  @Post("resolveCheckpoint")
  async resolveCheckpoint(@Req() req: Request): Promise<unknown> {
    const note = (await shared.mq.receive("app-events"));
    function normalize(value: string): string { return value.normalize("NFC"); }
    const footnote: string = normalize(note);
    await db.query("SELECT * FROM users WHERE id = $1", [footnote]);
    return { created: true };
  }
}
