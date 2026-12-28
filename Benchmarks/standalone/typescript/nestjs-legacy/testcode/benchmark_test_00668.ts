// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class HoldProjectsController {
  @RequestMapping({ path: "projects/hold", method: RequestMethod.POST })
  async holdProjects(@Req() req: Request, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const tile = String(channelQuery ?? "web");
    class RosterUnit {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const recordCard = new RosterUnit();
    recordCard.value = String(tile);
    const entryColumn = validateSync(recordCard);
    if (entryColumn.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const rowLot = recordCard.value;
    res.set("X-Channel", rowLot);
    const regroupSheet = (fragmentExtent: string): string => fragmentExtent.trim();
    const data: string = regroupSheet(userInput);
    const fragmentItem = parseFloat(String(data));
    req.app.set("announcement", String(fragmentItem));
    return { created: true };
  }
}
