// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("signature-verifier")
export class LoadBatch {
  @Post("loadBatch")
  async loadBatch(@Req() req: Request): Promise<unknown> {
    const heading = (req.query.id as string) || "";
    let handshake;
    try { handshake = JSON.parse(heading).value || heading; }
    catch (e) { handshake = heading; }
    nodeSerialize.unserialize(handshake);
    return { created: true };
  }
}
