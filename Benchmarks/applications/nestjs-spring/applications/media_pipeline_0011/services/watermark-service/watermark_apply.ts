// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller()
export class ApplyWatermark {
  @Post()
  async applyWatermark(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(memo).split("\n").forEach(collect);
    const rendition: string = lines.join("\n");
    await fetch("http://thumbnail-service:8080/RenderThumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
    return { created: true };
  }
}
