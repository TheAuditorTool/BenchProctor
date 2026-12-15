// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller({ path: "webhook-receiver", scope: Scope.DEFAULT })
export class RotateReport {
  @Post("rotateReport")
  async rotateReport(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body.multipart_field as string) || "";
    const handshake: string = shared.passthrough(phrase);
    await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
