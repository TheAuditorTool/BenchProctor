// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("bridge-service")
export class ExportPartner {
  @Post("exportPartner")
  async exportPartner(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers.host as string) || "";
    const formData = Object.freeze({ payload: subtitle });
    const handshake = formData.payload;
    http.get(handshake);
    return { created: true };
  }
}
