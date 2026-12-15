// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller()
export class RotateSummary {
  @RequestMapping({ path: "feature-flags/rotateSummary", method: RequestMethod.POST })
  async rotateSummary(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const persona: string = await new Promise<string>((resolve) => setImmediate(resolve, String(note)));
    const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(handshake);
    return { created: true };
  }
}
