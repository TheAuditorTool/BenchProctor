// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("upload-gateway")
export class RenderDigest {
  @Post("renderDigest")
  async renderDigest(@Req() req: Request): Promise<unknown> {
    const caption = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const montage = caption != null ? caption : '';
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [montage] });
    return { created: true };
  }
}
