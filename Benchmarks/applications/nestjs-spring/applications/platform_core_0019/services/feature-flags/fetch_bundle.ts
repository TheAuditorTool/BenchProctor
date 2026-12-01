// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("feature-flags")
export class FetchBundle {
  @Post("fetchBundle/:id")
  async fetchBundle(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(passage);
    const persona: string = readInput();
    return "<div>" + persona + "</div>";
  }
}
