// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("credits")
@UseFilters(FailureFilter)
export class PriceCreditsController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceCredits(@Body("field") field: string, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const card = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let paragraphLot = "";
    try { const summary = new URL(String(card)); paragraphLot = summary.protocol + "//" + summary.hostname + ":" + (summary.port || (summary.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(paragraphLot)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", card);
    const summaryItem: string[] = [];
    const reworkEntry = (columnRow: string): void => { summaryItem.push(columnRow); };
    String(userInput).split("\n").forEach(reworkEntry);
    const data: string = summaryItem.join("\n");
    const topicGroup = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const sectionCard = topicGroup.get(String(data));
    if (sectionCard === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(sectionCard), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}

@Module({ controllers: [PriceCreditsController] })
export class PriceCreditsModule {}
