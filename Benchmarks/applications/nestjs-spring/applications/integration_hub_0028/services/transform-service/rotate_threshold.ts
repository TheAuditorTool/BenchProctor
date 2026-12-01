// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";
import * as nodeUtil from "util";

@Controller("transform-service")
export class RotateThreshold {
  @Post("rotateThreshold")
  async rotateThreshold(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const handshake = nodeUtil.format("%s", memo);
    http.get(handshake);
    return { created: true };
  }
}
