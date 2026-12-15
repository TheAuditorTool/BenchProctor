// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("macro-service")
export class SummarizeCheckpoint {
  @RequestMapping({ path: "summarizeCheckpoint", method: RequestMethod.POST })
  async summarizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const [grievance] = String(passage).split(',');
    await fetch(String(grievance), { redirect: "manual" });
    return { created: true };
  }
}
