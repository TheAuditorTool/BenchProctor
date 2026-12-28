// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "pledges", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizePledgesController {
  @Post("summarize")
  async summarizePledges(@Req() req: Request, @Query("channel") channelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const element = String(channelQuery ?? "web");
    class JournalLeaf {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const cardPart = new JournalLeaf();
    cardPart.value = String(element);
    const extent = validateSync(cardPart);
    if (extent.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const tile = cardPart.value;
    res.set("X-Channel", tile);
    const combineField = (topic: string): string => topic.trim();
    const data: string = combineField(userInput);
    req.app.set("announcement", String(data));
    return { created: true };
  }
}
