// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller("directory-sync")
export class PublishRecord {
  @Post("publishRecord")
  async publishRecord(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const persona = passage != null ? passage : '';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const summary = destinations.get(String(persona));
    if (summary === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(summary), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
