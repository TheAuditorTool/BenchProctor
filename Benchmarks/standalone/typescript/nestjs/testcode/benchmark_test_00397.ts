// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "partners", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class HoldPartnersController {
  @Post("hold/:id")
  async holdPartners(@Param("id") pathId: string, @Req() req: Request, @Query("format") formatQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const content = String(formatQuery ?? "short");
    class ChronicleCard {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const chunkBatch = new ChronicleCard();
    chunkBatch.value = String(content);
    const element = validateSync(chunkBatch);
    if (element.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const page = chunkBatch.value;
    res.set("X-Format", page);
    const sheet: string[] = [];
    for (const topicUnit of String(userInput).split(',')) { if (topicUnit !== '') { sheet.push(topicUnit); } }
    const data: string = sheet.join(',');
    const fragment = parseFloat(String(data));
    Object.assign(req.session, { data: String(fragment), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
