// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "ratings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendRatingsController {
  @Post("extend/:id")
  async extendRatings(@Param("id") pathId: string, @Req() req: Request): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const heading = String(userInput).split(',').filter((fieldTile) => fieldTile.length > 0);
    const data = heading.join(' ');
    if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    req.session.data = String(data);
    return { created: true };
  }
}
