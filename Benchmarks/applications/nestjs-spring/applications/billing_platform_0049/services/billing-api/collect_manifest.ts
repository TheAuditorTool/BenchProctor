// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

@Controller()
export class CollectManifest {
  @Post()
  async collectManifest(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const chunks: string[] = [];
    chunks.push(String(citation));
    const dunning = chunks.join("");
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dunning));
    const outbound = { method: "get", url: String(remittance), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
