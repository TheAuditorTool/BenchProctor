// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "departments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyDepartmentsController {
  @Post("tally")
  async tallyDepartments(@Headers("authorization") auth: string, @Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const entry = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(entry))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", entry);
    const data = String(userInput).replace(/\u0000/g, "");
    class VolumeTile {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const partCard = new VolumeTile();
    partCard.value = String(data);
    const strip = validateSync(partCard);
    if (strip.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const recordPanel = partCard.value;
    req.session.data = String(recordPanel);
    return { created: true };
  }
}
