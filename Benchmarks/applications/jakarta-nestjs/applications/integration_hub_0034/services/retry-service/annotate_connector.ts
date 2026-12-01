// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("retry-service")
export class AnnotateConnector {
  @Post("annotateConnector")
  async annotateConnector(@Req() req: Request): Promise<unknown> {
    const heading = (req.body.field as string) || "";
    let handshake;
    try { handshake = JSON.parse(heading).value || heading; }
    catch (e) { handshake = heading; }
    JSON.parse(handshake);
    return { created: true };
  }
}
