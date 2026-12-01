// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("deploy-service")
export class PruneRelease {
  @Post("pruneRelease")
  async pruneRelease(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const footnote = note != null ? note : '';
    return "<div>" + footnote + "</div>";
  }
}
