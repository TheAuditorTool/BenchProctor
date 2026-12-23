// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class RenderTicket {
  @Post()
  async renderTicket(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers.accept as string) || "";
    const payload = { raw: blurb, get value() { return String(this.raw).normalize("NFC"); } };
    const inquiry = payload.value;
    const fileContent = fs.readFileSync("/var/app/data/" + inquiry, "utf8");
    return fileContent;
  }
}
