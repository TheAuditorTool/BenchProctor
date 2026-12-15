// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "upload-gateway", scope: Scope.DEFAULT })
export class UploadAsset {
  @Post("uploadAsset")
  async uploadAsset(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const montage = String(synopsis).split(",").map((part) => part.trim()).join(",");
    await fetch("http://metadata-index:8080/IndexMetadata", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
    return { created: true };
  }
}
