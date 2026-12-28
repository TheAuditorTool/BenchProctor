// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("proposals")
@UseFilters(FailureFilter)
export class RateProposalsController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async rateProposals(@Query("id") id: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const feedParam = String(feedQuery ?? "status");
    const card = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const subjectSlip = card.get(String(feedParam));
    if (subjectSlip === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Feed", subjectSlip);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const panelUnit = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    const cellStack = { method: "get", url: String(panelUnit), timeout: 5000, maxRedirects: 0 };
    await axios.request(cellStack);
    return { created: true };
  }
}

@Module({ controllers: [RateProposalsController] })
export class RateProposalsModule {}
