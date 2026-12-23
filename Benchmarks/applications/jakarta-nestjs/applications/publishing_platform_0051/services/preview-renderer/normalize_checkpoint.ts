// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

@Controller({ path: "preview-renderer", scope: Scope.DEFAULT })
export class NormalizeCheckpoint {
  @Post("normalizeCheckpoint")
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const transform = (v: string): string => v.trim();
    const byline: string = transform(note);
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
    http.get(addendum);
    return { created: true };
  }
}
