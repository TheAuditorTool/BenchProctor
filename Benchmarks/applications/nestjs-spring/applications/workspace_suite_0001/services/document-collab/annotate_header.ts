// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class AnnotateHeader {
  @Post()
  async annotateHeader(@Req() req: Request): Promise<unknown> {
    const passage = (req.cookies?.session_token as string) || "";
    const heading = String(passage).split(",").map((part) => part.trim()).join(",");
    await axios.head(String(heading), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
