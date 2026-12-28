// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class LoadSnapshot {
  @Post()
  async loadSnapshot(@Req() req: Request): Promise<unknown> {
    const caption = (req.body?.field as string) || "";
    const consignment = [String(caption), ""].filter((item) => item.length > 0)[0] ?? "";
    await axios.head(String(consignment), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
