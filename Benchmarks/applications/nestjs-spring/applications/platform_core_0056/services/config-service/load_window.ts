// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("config-service")
export class LoadWindow {
  @Post("loadWindow")
  async loadWindow(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-custom-header"] as string) || "";
    const persona = String(transcript).split(",").map((part) => part.trim()).join(",");
    await fetch(String(persona), { redirect: "manual" });
    return { created: true };
  }
}
