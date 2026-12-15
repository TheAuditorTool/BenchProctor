// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller("metrics-ingest")
export class IngestMetric {
  @Post("ingestMetric")
  async ingestMetric(@Req() req: Request): Promise<unknown> {
    const transcript = req.body.telemetry_payload || "";
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(transcript)) { throw new BadRequestException({error:"invalid"}); }
    const gauge = transcript;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: gauge });
    return page;
  }
}
