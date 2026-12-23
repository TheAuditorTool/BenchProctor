// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class BuildSchedule {
  @Post()
  async buildSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = [String(synopsis), ""].filter((item) => item.length > 0)[0] ?? "";
    const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
    await axios.post(String(note), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
